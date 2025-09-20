# frozen_string_literal: true

require "digest"

module Auth
  class ClientIdentifier
    def self.from(request)
      fingerprint = [request.user_agent.to_s, request.remote_ip.to_s].join(":")
      Digest::SHA256.hexdigest(fingerprint)
    end
  end
end
