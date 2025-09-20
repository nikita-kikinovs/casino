# frozen_string_literal: true

module Api
  module V1
    class SwaggerController < ApplicationController
      def index
        render json: {message: "Swagger UI is available via rswag", path: "/api-docs"}
      end
    end
  end
end
