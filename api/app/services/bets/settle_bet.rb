# frozen_string_literal: true

module Bets
  class SettleBet
    def initialize(bet:, result:, metadata:, idempotency_key: SecureRandom.uuid)
      @bet = bet
      @result = result
      @metadata = metadata || {}
      @idempotency_key = idempotency_key
    end

    def call
      Bet.transaction do
        return bet if bet.settled?

        if result == "won"
          payout = bet.expected_payout_cents
          bet.wallet.credit!(
            amount_cents: payout,
            transaction_type: "bet_payout",
            metadata: metadata.merge(bet_id: bet.id),
            idempotency_key: idempotency_key,
            bet: bet
          )
          bet.update!(payout_cents: payout)
          bet.settle_win!
        elsif result == "lost"
          bet.update!(payout_cents: 0)
          bet.settle_loss!
        else
          bet.wallet.credit!(
            amount_cents: bet.amount_cents,
            transaction_type: "bet_refund",
            metadata: metadata.merge(bet_id: bet.id),
            idempotency_key: idempotency_key,
            bet: bet
          )
          bet.cancel!
        end

        bet.update!(result: result, metadata: bet.metadata.merge(metadata))

        bet
      end
    end

    private

    attr_reader :bet, :result, :metadata, :idempotency_key
  end
end
