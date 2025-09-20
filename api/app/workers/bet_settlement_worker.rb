# frozen_string_literal: true

class BetSettlementWorker
  include Sidekiq::Worker

  sidekiq_options queue: :bets, retry: 3

  def perform(bet_id, result, metadata = {})
    bet = Bet.find(bet_id)
    Bets::SettleBet.new(
      bet: bet,
      result: result,
      metadata: metadata.symbolize_keys
    ).call
  end
end
