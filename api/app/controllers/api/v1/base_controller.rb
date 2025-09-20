# frozen_string_literal: true

module Api
  module V1
    class BaseController < ApplicationController
      include Pagy::Backend

      before_action :authenticate_user!
      after_action :verify_authorized, except: :index
      after_action :verify_policy_scoped, only: :index
      before_action :enforce_self_exclusion
      before_action :set_current_user

      rescue_from ActiveRecord::RecordInvalid, with: :render_record_invalid

      private

      def paginate(collection)
        pagy(collection, items: pagination_params[:limit])
      end

      def pagination_params
        {
          limit: params.fetch(:limit, 25).to_i.clamp(1, 100)
        }
      end

      def set_current_user
        Current.user = current_user
        Current.ip_address = request.remote_ip
      end

      def enforce_self_exclusion
        if current_user&.self_excluded?
          sign_out current_user
          render_error(status: :forbidden, code: "self_excluded", message: "Account is self-excluded") and return
        end

        setting = current_user&.responsible_gaming_setting
        return unless setting

        geo_country = request.headers["X-Geo-Country"].presence
        if setting.self_forbidden?(geo_country)
          render_error(status: :forbidden, code: "geo_restricted", message: "Access from your region is restricted.") and return
        end
      end

      def render_record_invalid(exception)
        render_error(
          status: :unprocessable_entity,
          code: "validation_error",
          message: "Validation failed",
          errors: exception.record.errors.to_hash(true)
        )
      end
    end
  end
end
