# frozen_string_literal: true

class CreateWalletTransactions < ActiveRecord::Migration[7.1]
  def change
    create_table :wallet_transactions, id: :uuid do |t|
      t.references :wallet, null: false, type: :uuid
      t.references :user, null: false, type: :uuid
      t.references :bet, type: :uuid
      t.string :transaction_type, null: false
      t.string :entry_type, null: false
      t.bigint :amount_cents, null: false
      t.string :currency, null: false, default: "USD"
      t.string :status, null: false, default: "pending"
      t.string :idempotency_key, null: false
      t.jsonb :metadata, null: false, default: {}
      t.datetime :processed_at

      t.timestamps
    end

    add_index :wallet_transactions, :idempotency_key, unique: true
    add_index :wallet_transactions, %i[wallet_id created_at]
    add_index :wallet_transactions, %i[user_id created_at]
  end
end
