# frozen_string_literal: true

require "openssl"

module Games
  class RngService
    def self.random_float(server_seed:, client_seed:, nonce:)
      data = "#{client_seed}:#{nonce}"
      digest = OpenSSL::HMAC.hexdigest("SHA256", server_seed, data)
      (digest[0..7].to_i(16) / 2**32.to_f).round(8)
    end

    def self.spin_slots(server_seed:, client_seed:, nonce:, reel_size: 10)
      rng = random_float(server_seed: server_seed, client_seed: client_seed, nonce: nonce)
      ((rng * reel_size).floor % reel_size) + 1
    end

    def self.spin_roulette(server_seed:, client_seed:, nonce:)
      rng = random_float(server_seed: server_seed, client_seed: client_seed, nonce: nonce)
      (rng * 37).floor % 37
    end
  end
end
