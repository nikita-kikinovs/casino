# frozen_string_literal: true

class WalletSerializer
  include JSONAPI::Serializer

  set_type :wallet

  attributes :balance_cents, :currency, :status, :updated_at

  attribute :transactions do |wallet|
    wallet.wallet_transactions.limit(20).order(created_at: :desc).map do |tx|
      {
        id: tx.id,
        transaction_type: tx.transaction_type,
        entry_type: tx.entry_type,
        amount_cents: tx.amount_cents,
        currency: tx.currency,
        status: tx.status,
        created_at: tx.created_at
      }
    end
  end
end
