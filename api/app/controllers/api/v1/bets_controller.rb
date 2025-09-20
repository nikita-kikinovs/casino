# frozen_string_literal: true

module Api
  module V1
    class BetsController < BaseController
      def index
        bets = policy_scope(Bet).includes(:game_session, :game).order(created_at: :desc)
        paginated, records = paginate(bets)
        render json: {
          data: BetSerializer.new(records).serializable_hash[:data],
          meta: pagy_metadata(paginated)
        }
      end

      def show
        bet = current_user.bets.find(params[:id])
        authorize bet
        render json: BetSerializer.new(bet).serializable_hash, status: :ok
      end

      def create
        bet_params = params.require(:bet).permit(:game_session_id, :amount_cents, :odds, :rtp, metadata: {})
        game_session = current_user.game_sessions.find(bet_params[:game_session_id])
        authorize game_session, :place_bet?

        odds_value = (bet_params[:odds] || 1.0).to_f
        metadata = (bet_params[:metadata] || {}).to_h

        bet = Bets::PlaceBet.new(
          user: current_user,
          game_session: game_session,
          amount_cents: bet_params[:amount_cents].to_i,
          odds: odds_value,
          rtp: bet_params[:rtp]&.to_f,
          metadata: metadata,
          idempotency_key: request.headers["Idempotency-Key"] || SecureRandom.uuid
        ).call

        authorize bet
        render json: BetSerializer.new(bet).serializable_hash, status: :created
      rescue ActiveRecord::RecordInvalid => e
        render_record_invalid(e)
      rescue ActiveRecord::RecordNotFound
        render_error(status: :not_found, code: "not_found", message: "Game session not found")
      rescue => e
        render_error(status: :unprocessable_entity, code: "bet_error", message: e.message)
      end

      def cancel
        bet = current_user.bets.find(params[:id])
        authorize bet, :cancel?

        Bets::SettleBet.new(
          bet: bet,
          result: "cancelled",
          metadata: {cancel_reason: params[:reason]},
          idempotency_key: request.headers["Idempotency-Key"] || SecureRandom.uuid
        ).call

        render json: BetSerializer.new(bet.reload).serializable_hash, status: :ok
      end
    end
  end
end
