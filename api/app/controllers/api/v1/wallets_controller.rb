# frozen_string_literal: true

module Api
  module V1
    class WalletsController < BaseController
      def show
        wallet = current_user.wallet
        authorize wallet
        render json: WalletSerializer.new(wallet).serializable_hash, status: :ok
      end
    end
  end
end
