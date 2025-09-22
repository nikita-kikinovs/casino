# frozen_string_literal: true

require "securerandom"

module Auth
  class RefreshTokenService
    DEFAULT_TTL = 30.days

    class << self
      def issue!(user:, client_identifier:, ip:, user_agent:)
        refresh_token = SecureRandom.hex(32)
        csrf_token = SecureRandom.hex(16)

        record = user.user_refresh_tokens.find_or_initialize_by(client_identifier: client_identifier)
        record.assign_attributes(
          token_digest: UserRefreshToken.digest_for(refresh_token),
          csrf_token_digest: UserRefreshToken.digest_for(csrf_token),
          expires_at: Time.current + DEFAULT_TTL,
          revoked_at: nil,
          last_sign_in_ip: ip,
          user_agent: user_agent
        )
        record.save!

        {refresh_token: refresh_token, csrf_token: csrf_token}
      end

      def rotate!(refresh_token:, user:, client_identifier:, ip:, user_agent:)
        record = locate_active_token(refresh_token)
        raise Auth::Errors::InvalidRefreshToken, "Invalid refresh token" unless record&.user == user

        new_refresh = SecureRandom.hex(32)
        new_csrf = SecureRandom.hex(16)

        record.update!(
          token_digest: UserRefreshToken.digest_for(new_refresh),
          csrf_token_digest: UserRefreshToken.digest_for(new_csrf),
          expires_at: Time.current + DEFAULT_TTL,
          revoked_at: nil,
          client_identifier: client_identifier,
          last_sign_in_ip: ip,
          user_agent: user_agent
        )

        {refresh_token: new_refresh, csrf_token: new_csrf}
      end

      def revoke!(refresh_token)
        return if refresh_token.blank?

        record = locate_token(refresh_token)
        record&.revoke!
      end

      def locate_active_token(refresh_token)
        record = locate_token(refresh_token)
        return if record.nil?
        raise Auth::Errors::ExpiredRefreshToken, "Refresh token expired" unless record.active?

        record
      end

      def locate_token(refresh_token)
        digest = UserRefreshToken.digest_for(refresh_token)
        UserRefreshToken.find_by(token_digest: digest)
      end
    end
  end
end
