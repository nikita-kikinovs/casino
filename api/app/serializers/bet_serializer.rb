# frozen_string_literal: true

class BetSerializer
  include JSONAPI::Serializer

  set_type :bet

  attributes :status, :result, :amount_cents, :currency, :odds, :rtp, :payout_cents, :placed_at, :settled_at, :metadata

  attribute :game do |bet|
    next unless bet.game

    {
      id: bet.game.id,
      name: bet.game.name,
      game_type: bet.game.game_type
    }
  end
end
