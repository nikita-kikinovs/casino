# frozen_string_literal: true

module Api
  module V1
    module Auth
      class RegistrationsController < Devise::RegistrationsController
        respond_to :json
        skip_before_action :verify_authenticity_token, raise: false
        before_action :configure_sign_up_params, only: [:create]

        def create
          build_resource(sign_up_params)
          resource.role ||= :player

          if resource.save
            resource.ensure_wallet!
            resource.ensure_responsible_gaming_setting
            render json: {
              message: "Registration successful. Please confirm your email.",
              user: UserSerializer.new(resource).serializable_hash[:data][:attributes].merge(id: resource.id)
            }, status: :created
          else
            render json: {errors: resource.errors.full_messages}, status: :unprocessable_entity
          end
        end

        private

        def configure_sign_up_params
          devise_parameter_sanitizer.permit(:sign_up, keys: %i[preferred_locale])
        end
      end
    end
  end
end
