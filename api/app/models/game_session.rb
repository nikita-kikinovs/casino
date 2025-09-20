# frozen_string_literal: true

class GameSession < ApplicationRecord
  include AASM

  belongs_to :game
  belongs_to :user
  has_many :bets, dependent: :destroy

  validates :server_seed, :client_seed, :status, presence: true
  validates :nonce, numericality: {greater_than_or_equal_to: 0}

  before_validation :assign_defaults, on: :create

  aasm column: :status do
    state :active, initial: true
    state :completed
    state :cancelled

    event :complete do
      transitions from: :active, to: :completed, after: -> { update!(ended_at: Time.current) }
    end

    event :cancel do
      transitions from: %i[active completed], to: :cancelled, after: -> { update!(ended_at: Time.current) }
    end
  end

  def next_nonce!
    with_lock do
      increment!(:nonce)
      nonce
    end
  end

  private

  def assign_defaults
    self.server_seed ||= SecureRandom.hex(32)
    self.client_seed ||= SecureRandom.hex(16)
    self.started_at ||= Time.current
  end
end
