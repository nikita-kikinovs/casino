# frozen_string_literal: true

Rack::Attack.cache.store = ActiveSupport::Cache::MemoryStore.new unless Rails.env.production?

class Rack::Attack
  throttle("req/ip", limit: 100, period: 1.minute) do |req|
    req.ip unless Rails.env.test?
  end

  throttle("logins/email", limit: 5, period: 20.seconds) do |req|
    next unless req.path == "/api/v1/auth/sign_in" && req.post?

    begin
      body = req.body.read
      req.body.rewind
      parsed = JSON.parse(body)
      parsed.dig("user", "email")&.downcase
    rescue JSON::ParserError
      nil
    end
  end
end
