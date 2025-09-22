# frozen_string_literal: true

module Api
  module V1
    module Auth
      class RefreshTokensController < ApplicationController
        def create
          refresh_token = params.require(:refresh_token)
          csrf_token = request.headers["X-CSRF-Token"] || params[:csrf_token]
          raise ::Auth::Errors::InvalidRefreshToken, "Missing CSRF token" if csrf_token.blank?

          record = ::Auth::RefreshTokenService.locate_active_token(refresh_token)
          raise ::Auth::Errors::InvalidRefreshToken, "Invalid refresh token" unless record
          raise ::Auth::Errors::InvalidRefreshToken, "CSRF token mismatch" unless record.matches_csrf?(csrf_token)

          user = record.user
          user.rotate_jwt_jti!
          access_token = ::Auth::AccessTokenService.issue(user)
          new_bundle = ::Auth::RefreshTokenService.rotate!(
            refresh_token: refresh_token,
            user: user,
            client_identifier: ::Auth::ClientIdentifier.from(request),
            ip: request.remote_ip,
            user_agent: request.user_agent
          )

          response.set_header("Authorization", "Bearer #{access_token}")
          response.set_header("X-CSRF-Token", new_bundle[:csrf_token]) if new_bundle[:csrf_token]

          render json: payload_for(user, access_token, new_bundle), status: :ok
        rescue ::Auth::Errors::InvalidRefreshToken, ::Auth::Errors::ExpiredRefreshToken => e
          render_error(status: :unauthorized, code: "invalid_refresh_token", message: e.message)
        rescue ActionController::ParameterMissing => e
          render_error(status: :bad_request, code: "invalid_request", message: e.message)
        end

        private

        def payload_for(user, access_token, bundle)
          {
            user: UserSerializer.new(user).serializable_hash[:data][:attributes].merge(id: user.id),
            tokens: {
              access: access_token,
              refresh: bundle[:refresh_token],
              csrf: bundle[:csrf_token],
              token_type: "Bearer",
              expires_in: Devise::JWT.config.expiration_time.to_i
            }
          }
        end
      end
    end
  end
end
