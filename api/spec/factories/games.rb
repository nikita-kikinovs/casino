# frozen_string_literal: true

FactoryBot.define do
  factory :game do
    sequence(:name) { |n| "Demo Game #{n}" }
    sequence(:slug) { |n| "demo-game-#{n}" }
    game_type { "slots" }
    rtp { 96.5 }
    enabled { true }
  end
end
