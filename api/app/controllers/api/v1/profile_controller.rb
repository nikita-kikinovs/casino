# frozen_string_literal: true

module Api
  module V1
    class ProfileController < BaseController
      def show
        authorize current_user
        render json: UserSerializer.new(current_user).serializable_hash, status: :ok
      end
    end
  end
end
