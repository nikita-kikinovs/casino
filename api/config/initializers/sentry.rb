# frozen_string_literal: true

if defined?(Sentry)
  Sentry.init do |config|
    config.dsn = ENV["SENTRY_DSN"]
    config.breadcrumbs_logger = %i[active_support_logger http_logger]
    config.traces_sample_rate = ENV.fetch("SENTRY_TRACES_SAMPLE_RATE", 0.0).to_f
    config.environment = ENV.fetch("SENTRY_ENV", Rails.env)
  end
end
