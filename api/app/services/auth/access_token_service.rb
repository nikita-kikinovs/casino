# frozen_string_literal: true

module Auth
  class AccessTokenService
    def self.issue(user)
      encoder = Warden::JWTAuth::UserEncoder.new
      token, _payload = encoder.call(user, :user, nil)
      token
    end
  end
end
