# frozen_string_literal: true

module Api
  module V1
    class DashboardController < BaseController
      skip_after_action :verify_policy_scoped
      skip_after_action :verify_authorized
      after_action :verify_authorized, only: :show

      def show
        authorize :dashboard, :show?

        wallet = ensure_wallet
        totals = aggregate_totals
        recent_bets = current_user.bets
          .includes(game_session: :game)
          .order(placed_at: :desc)
          .limit(5)

        render json: {
          wallet: serialize_wallet(wallet),
          recent_bets: recent_bets.map { |bet| serialize_bet(bet) },
          limits: build_limits,
          total_winnings_cents: totals[:winnings],
          total_wagers_cents: totals[:wagers]
        }, status: :ok
      end

      private

      def ensure_wallet
        current_user.wallet || current_user.ensure_wallet!
      end

      def ensure_responsible_settings
        current_user.responsible_gaming_setting || current_user.ensure_responsible_gaming_setting
      end

      def aggregate_totals
        bets = current_user.bets
        {
          winnings: bets.where(status: 'won').sum(:payout_cents),
          wagers: bets.sum(:amount_cents)
        }
      end

      def serialize_wallet(wallet)
        {
          balance_cents: wallet.balance_cents,
          currency: wallet.currency,
          updated_at: wallet.updated_at.iso8601
        }
      end

      def serialize_bet(bet)
        {
          id: bet.id,
          game_name: bet.game&.name || bet.game_session&.game&.name || 'Unknown game',
          amount_cents: bet.amount_cents,
          payout_cents: bet.payout_cents,
          status: bet.status,
          placed_at: bet.placed_at.iso8601
        }
      end

      def build_limits
        settings = ensure_responsible_settings

        [
          {
            type: 'deposit',
            current: settings&.daily_deposit_limit_cents,
            window: 'daily'
          },
          {
            type: 'bet',
            current: settings&.daily_bet_limit_cents,
            window: 'daily'
          },
          {
            type: 'loss',
            current: settings&.daily_loss_limit_cents,
            window: 'daily'
          }
        ]
      end
    end
  end
end
