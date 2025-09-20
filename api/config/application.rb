require_relative "boot"

require "rails"
# Pick the frameworks you want:
require "active_model/railtie"
require "active_job/railtie"
require "active_record/railtie"
# require "active_storage/engine"
require "action_controller/railtie"
require "action_mailer/railtie"
# require "action_mailbox/engine"
# require "action_text/engine"
require "action_view/railtie"
# require "action_cable/engine"
# require "rails/test_unit/railtie"

# Require the gems listed in Gemfile, including any gems
# you've limited to :test, :development, or :production.
Bundler.require(*Rails.groups)

module Api
  class Application < Rails::Application
    # Initialize configuration defaults for originally generated Rails version.
    config.load_defaults 7.1

    config.time_zone = "UTC"
    config.active_record.default_timezone = :utc
    config.generators do |g|
      g.orm :active_record, primary_key_type: :uuid
      g.test_framework :rspec
      g.helper false
      g.assets false
      g.system_tests false
    end

    config.autoload_paths << config.root.join("app/services")
    config.autoload_paths << config.root.join("app/serializers")
    config.autoload_paths << config.root.join("app/policies")
    config.autoload_paths << config.root.join("app/workers")

    config.middleware.use Rack::Attack

    config.action_dispatch.default_headers.merge!({
      "X-Frame-Options" => "DENY",
      "X-Content-Type-Options" => "nosniff",
      "X-XSS-Protection" => "0",
      "Referrer-Policy" => "strict-origin-when-cross-origin",
      "Permissions-Policy" => "geolocation=(), microphone=()",
      "Content-Security-Policy" => "default-src 'none'; frame-ancestors 'none'; sandbox"
    })

    config.active_job.queue_adapter = :sidekiq

    config.api_only = true
  end
end
