# frozen_string_literal: true

class ApplicationController < ActionController::API
  include ActionController::MimeResponds
  include Pundit::Authorization

  around_action :set_time_zone
  before_action :ensure_request_id
  after_action :reset_current

  rescue_from Pundit::NotAuthorizedError, with: :render_forbidden
  rescue_from ActiveRecord::RecordNotFound, with: :render_not_found
  rescue_from ActionController::ParameterMissing, with: :render_unprocessable

  private

  def render_error(status:, code:, message:, errors: nil)
    render json: {
      status: code,
      message: message,
      errors: errors,
      request_id: Current.request_id
    }.compact_blank, status: status
  end

  def render_not_found(exception)
    render_error(status: :not_found, code: "not_found", message: exception.message)
  end

  def render_forbidden(_exception)
    render_error(status: :forbidden, code: "forbidden", message: "You are not authorized to perform this action")
  end

  def render_unprocessable(exception)
    render_error(status: :unprocessable_entity, code: "invalid_request", message: exception.message)
  end

  def ensure_request_id
    Current.request_id = request.uuid
    response.set_header("X-Request-Id", Current.request_id)
  end

  def set_time_zone
    Time.use_zone("UTC") { yield }
  end

  def reset_current
    Current.reset
  end
end
