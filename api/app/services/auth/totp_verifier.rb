# frozen_string_literal: true

module Auth
  class TotpVerifier
    class << self
      def verify!(user:, totp_code:, backup_code: nil)
        return true unless user.otp_enabled?

        if totp_code.present?
          return true if user.verify_totp!(totp_code)
          raise Auth::Errors::InvalidTotp, "Invalid TOTP code"
        end

        if backup_code.present?
          return true if user.consume_backup_code!(backup_code)
          raise Auth::Errors::InvalidTotp, "Invalid backup code"
        end

        raise Auth::Errors::MissingTotp, "TOTP code required"
      end
    end
  end
end
