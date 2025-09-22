# frozen_string_literal: true

class DashboardPolicy
  attr_reader :user, :record

  def initialize(user, record)
    @user = user
    @record = record
  end

  def show?
    user.present?
  end
end
