# frozen_string_literal: true

class BetPolicy < ApplicationPolicy
  def show?
    owner? || user&.admin?
  end

  def create?
    owner?
  end

  def cancel?
    owner? && record.pending?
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
