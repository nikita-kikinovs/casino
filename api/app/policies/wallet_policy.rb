# frozen_string_literal: true

class WalletPolicy < ApplicationPolicy
  def show?
    owner? || user&.admin?
  end

  def owner?
    user.present? && record.user_id == user.id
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
end
