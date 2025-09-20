# frozen_string_literal: true

module Bets
  class PlaceBet
    RESULT_PENDING = "pending"

    def initialize(user:, game_session:, amount_cents:, odds:, rtp:, metadata:, idempotency_key:)
      @user = user
      @game_session = game_session
      @wallet = user.wallet
      @amount_cents = amount_cents
      @odds = odds
      @rtp = rtp
      @metadata = metadata || {}
      @idempotency_key = idempotency_key
    end

    def call
      raise StandardError, "Game session is no longer active" unless game_session.active?
      ensure_limits!

      Bet.transaction do
        existing_bet = Bet.find_by(idempotency_key: idempotency_key)
        return existing_bet if existing_bet

        wallet.debit!(
          amount_cents: amount_cents,
          transaction_type: "bet_wager",
          metadata: metadata.merge(game_id: game_session.game_id, game_session_id: game_session.id),
          idempotency_key: idempotency_key,
          bet: nil
        )

        Bet.create!(
          user: user,
          wallet: wallet,
          game_session: game_session,
          amount_cents: amount_cents,
          odds: odds,
          rtp: rtp,
          metadata: metadata,
          currency: wallet.currency,
          idempotency_key: idempotency_key,
          placed_at: Time.current
        )
      end
    end

    private

    attr_reader :user, :game_session, :wallet, :amount_cents, :odds, :rtp, :metadata, :idempotency_key

    def ensure_limits!
      setting = user.responsible_gaming_setting
      return unless setting

      if setting.cooldown_active? && setting.cooldown_ends_at&.future?
        raise StandardError, "Cooling off period in effect"
      end

      if setting.self_exclusion_expires_at&.future?
        user.update!(self_excluded: true)
        raise StandardError, "User is self-excluded"
      end

      if setting.daily_bet_limit_cents && (daily_bet_volume + amount_cents > setting.daily_bet_limit_cents)
        raise StandardError, "Daily bet limit reached"
      end

      if setting.daily_loss_limit_cents && (daily_loss + amount_cents > setting.daily_loss_limit_cents)
        raise StandardError, "Daily loss limit reached"
      end
    end

    def daily_bet_volume
      @daily_bet_volume ||= user.bets.where("placed_at >= ?", Time.current.beginning_of_day).sum(:amount_cents)
    end

    def daily_loss
      debits = user.wallet_transactions.debits.where("created_at >= ?", Time.current.beginning_of_day).sum(:amount_cents)
      credits = user.wallet_transactions.credits.where("created_at >= ?", Time.current.beginning_of_day).sum(:amount_cents)
      (debits - credits).clamp(0, Float::INFINITY)
    end
  end
end
