# frozen_string_literal: true

module Api
  module V1
    class GamesController < BaseController
      skip_before_action :authenticate_user!, only: %i[index show]
      skip_after_action :verify_authorized, only: :index

      skip_before_action :enforce_self_exclusion, only: %i[index show]

      def index
        games = policy_scope(Game).order(:name)
        render json: GameSerializer.new(games).serializable_hash, status: :ok
      end

      def show
        game = Game.find_by!(slug: params[:slug])
        authorize game
        render json: GameSerializer.new(game).serializable_hash, status: :ok
      end
    end
  end
end
