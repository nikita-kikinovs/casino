# frozen_string_literal: true

require "swagger_helper"

RSpec.describe "Authentication", type: :request do
  path "/api/v1/auth/sign_in" do
    post "Sign in" do
      tags "Auth"
      consumes "application/json"
      parameter name: :payload, in: :body, schema: {
        type: :object,
        properties: {
          user: {
            type: :object,
            properties: {
              email: {type: :string, format: :email},
              password: {type: :string}
            },
            required: %w[email password]
          }
        },
        required: %w[user]
      }

      response "401", "unauthorized" do
        let(:payload) do
          {user: {email: "missing@example.com", password: "WrongPassword123!"}}
        end

        run_test! do |response|
          expect(response.status).to eq(401)
        end
      end
    end
  end
end
