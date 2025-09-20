# frozen_string_literal: true

FactoryBot.define do
  factory :game_session do
    association :game
    association :user
  end
end
