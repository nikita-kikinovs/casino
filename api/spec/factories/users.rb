# frozen_string_literal: true

FactoryBot.define do
  factory :user do
    sequence(:email) { |n| "user#{n}@casino.test" }
    password { "Password123!" }
    password_confirmation { password }
    role { :player }
    preferred_locale { "en" }
    confirmed_at { Time.current }
  end
end
