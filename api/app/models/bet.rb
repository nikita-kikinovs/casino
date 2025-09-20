# frozen_string_literal: true

class Bet < ApplicationRecord
  include AASM

  belongs_to :game_session
  belongs_to :user
  belongs_to :wallet

  has_one :game, through: :game_session
  has_many :wallet_transactions

  validates :amount_cents, numericality: {greater_than: 0}
  validates :currency, presence: true
  validates :status, presence: true

  before_validation :set_defaults, on: :create

  aasm column: :status do
    state :pending, initial: true
    state :won
    state :lost
    state :cancelled

    event :settle_win do
      transitions from: :pending, to: :won
      after { self.settled_at = Time.current }
    end

    event :settle_loss do
      transitions from: :pending, to: :lost
      after { self.settled_at = Time.current }
    end

    event :cancel do
      transitions from: :pending, to: :cancelled
      after { self.settled_at = Time.current }
    end
  end

  def settled?
    !pending?
  end

  def payout_multiplier
    odds || 1.0
  end

  def expected_payout_cents
    (amount_cents * payout_multiplier).to_i
  end

  private

  def set_defaults
    self.currency ||= wallet&.currency || "USD"
    self.placed_at ||= Time.current
  end
end
