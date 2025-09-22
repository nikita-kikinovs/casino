# frozen_string_literal: true

module Api
  module V1
    module Auth
      class SessionsController < Devise::SessionsController
        respond_to :json

        def create
          self.resource = warden.authenticate!(auth_options)
          ::Auth::TotpVerifier.verify!(
            user: resource,
            totp_code: params[:totp_code],
            backup_code: params[:backup_code]
          )
          resource.rotate_jwt_jti!
          sign_in(resource_name, resource)
          token = request.env["warden-jwt_auth.token"]
          refresh_bundle = ::Auth::RefreshTokenService.issue!(
            user: resource,
            client_identifier: ::Auth::ClientIdentifier.from(request),
            ip: request.remote_ip,
            user_agent: request.user_agent
          )

          render_session(resource, token, refresh_bundle, status: :created)
        rescue ::Auth::Errors::MissingTotp, ::Auth::Errors::InvalidTotp => e
          render_error(status: :unauthorized, code: "totp_required", message: e.message)
        end

        def destroy
          refresh_token = params[:refresh_token]
          ::Auth::RefreshTokenService.revoke!(refresh_token) if refresh_token.present?
          sign_out(resource_name)
          render json: {message: "Signed out"}, status: :ok
        end

        private

        def render_session(user, access_token, refresh_bundle, status: :ok)
          response.set_header("Authorization", "Bearer #{access_token}") if access_token.present?
          response.set_header("X-CSRF-Token", refresh_bundle[:csrf_token]) if refresh_bundle[:csrf_token]

          payload = {
            user: UserSerializer.new(user).serializable_hash[:data][:attributes].merge(id: user.id),
            tokens: {
              access: access_token,
              refresh: refresh_bundle[:refresh_token],
              csrf: refresh_bundle[:csrf_token],
              token_type: "Bearer",
              expires_in: Devise::JWT.config.expiration_time.to_i
            }
          }

          render json: payload, status: status
        end
      end
    end
  end
end
