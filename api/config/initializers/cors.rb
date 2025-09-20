# frozen_string_literal: true

Rails.application.config.middleware.insert_before 0, Rack::Cors do
  allow do
    allowed_origins = ENV.fetch("CORS_ALLOWED_ORIGINS", "http://localhost:5173").split(",")
    origins do |origin, _env|
      Rails.env.development? || allowed_origins.include?(origin)
    end

    resource "*",
      headers: :any,
      expose: %w[Authorization X-Request-Id],
      methods: %i[get post put patch delete options head],
      max_age: 600
  end
end
