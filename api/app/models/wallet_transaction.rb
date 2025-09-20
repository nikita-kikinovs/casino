# frozen_string_literal: true

class WalletTransaction < ApplicationRecord
  ENTRY_TYPES = %w[credit debit].freeze
  STATUSES = %w[pending confirmed failed reversed].freeze

  belongs_to :wallet
  belongs_to :user
  belongs_to :bet, optional: true

  validates :transaction_type, presence: true
  validates :entry_type, inclusion: {in: ENTRY_TYPES}
  validates :status, inclusion: {in: STATUSES}
  validates :amount_cents, numericality: {greater_than: 0}
  validates :idempotency_key, presence: true, uniqueness: true

  scope :credits, -> { where(entry_type: "credit") }
  scope :debits, -> { where(entry_type: "debit") }

  def credit?
    entry_type == "credit"
  end

  def debit?
    entry_type == "debit"
  end
end
