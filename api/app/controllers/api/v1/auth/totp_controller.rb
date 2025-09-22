# frozen_string_literal: true

module Api
  module V1
    module Auth
      class TotpController < Api::V1::BaseController
        def create
          if current_user.otp_enabled?
            return render_error(status: :unprocessable_entity, code: "totp_already_enabled", message: "Two-factor authentication already enabled")
          end

          current_user.enable_totp!
          qr = build_provisioning_uri

          render json: {
            secret: current_user.otp_secret,
            provisioning_uri: qr
          }, status: :created
        end

        def verify
          ::Auth::TotpVerifier.verify!(
            user: current_user,
            totp_code: params.require(:code),
            backup_code: nil
          )
          current_user.update!(otp_enabled: true)

          render json: {message: "2FA verified", otp_enabled: true}
        rescue ::Auth::Errors::InvalidTotp, ::Auth::Errors::MissingTotp => e
          render_error(status: :unprocessable_entity, code: "invalid_totp", message: e.message)
        end

        def destroy
          unless current_user.otp_enabled?
            return render_error(status: :unprocessable_entity, code: "totp_not_enabled", message: "Two-factor authentication is not enabled")
          end

          current_user.disable_totp!
          render json: {message: "2FA disabled"}
        end

        def backup_codes
          unless current_user.otp_enabled?
            return render_error(status: :unprocessable_entity, code: "totp_not_enabled", message: "Enable 2FA to generate backup codes")
          end

          codes = current_user.generate_backup_codes!
          render json: {backup_codes: codes}
        end

        private

        def build_provisioning_uri
          issuer = ENV.fetch("TOTP_ISSUER", "CasinoAPI")
          totp = ROTP::TOTP.new(current_user.otp_secret, issuer: issuer)
          totp.provisioning_uri(current_user.email)
        end
      end
    end
  end
end
