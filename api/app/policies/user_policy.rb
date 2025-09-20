# frozen_string_literal: true

class UserPolicy < ApplicationPolicy
  def show?
    user.present? && user.id == record.id
  end

  def update?
    user&.admin? || owner?
  end

  def owner?
    user.present? && user.id == record.id
  end

  class Scope < Scope
    def resolve
      if user&.admin?
        scope.all
      else
        scope.where(id: user&.id)
      end
    end
  end
end
