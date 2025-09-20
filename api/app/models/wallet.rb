# frozen_string_literal: true

class Wallet < ApplicationRecord
  belongs_to :user
  has_many :wallet_transactions, dependent: :destroy
  has_many :bets, dependent: :nullify

  validates :currency, presence: true
  validates :balance_cents, numericality: {greater_than_or_equal_to: 0}
  validates :status, inclusion: {in: %w[active locked closed]}

  def apply_transaction!(amount_cents:, entry_type:, transaction_type:, idempotency_key:, metadata: {}, bet: nil, status: "confirmed")
    raise ArgumentError, "amount_cents must be positive" unless amount_cents.positive?
    raise ArgumentError, "entry_type must be credit or debit" unless %w[credit debit].include?(entry_type)

    with_lock do
      existing = wallet_transactions.find_by(idempotency_key: idempotency_key)
      return existing if existing

      new_balance = (entry_type == "credit") ? balance_cents + amount_cents : balance_cents - amount_cents
      if new_balance.negative?
        raise StandardError, "Insufficient funds"
      end

      transaction = wallet_transactions.create!(
        wallet: self,
        user: user,
        bet: bet,
        amount_cents: amount_cents,
        entry_type: entry_type,
        transaction_type: transaction_type,
        currency: currency,
        metadata: metadata,
        status: status,
        idempotency_key: idempotency_key,
        processed_at: Time.current
      )

      update!(balance_cents: new_balance, ledger_lock_version: ledger_lock_version + 1)

      transaction
    end
  end

  def credit!(amount_cents:, transaction_type:, idempotency_key:, metadata: {}, bet: nil)
    apply_transaction!(
      amount_cents: amount_cents,
      entry_type: "credit",
      transaction_type: transaction_type,
      metadata: metadata,
      idempotency_key: idempotency_key,
      bet: bet
    )
  end

  def debit!(amount_cents:, transaction_type:, idempotency_key:, metadata: {}, bet: nil)
    apply_transaction!(
      amount_cents: amount_cents,
      entry_type: "debit",
      transaction_type: transaction_type,
      metadata: metadata,
      idempotency_key: idempotency_key,
      bet: bet
    )
  end
end
