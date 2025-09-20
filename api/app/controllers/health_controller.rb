# frozen_string_literal: true

class HealthController < ApplicationController
  skip_before_action :ensure_request_id
  skip_before_action :authenticate_user!, raise: false

  def show
    render json: {status: "ok", timestamp: Time.current}, status: :ok
  end
end
