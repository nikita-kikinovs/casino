# frozen_string_literal: true

class GameSessionPolicy < ApplicationPolicy
  def show?
    owner? || user&.admin?
  end

  def place_bet?
    owner? && record.active?
  end

  class Scope < Scope
    def resolve
      if user&.admin?
        scope.all
      else
        scope.where(user_id: user&.id)
      end
    end
  end

  private

  def owner?
    user.present? && record.user_id == user.id
  end
end
