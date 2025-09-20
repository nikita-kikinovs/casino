# frozen_string_literal: true

class GameSerializer
  include JSONAPI::Serializer

  set_type :game

  attributes :name, :slug, :game_type, :rtp, :enabled
  attribute :metadata
end
