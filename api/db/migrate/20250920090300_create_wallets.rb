# frozen_string_literal: true

class CreateWallets < ActiveRecord::Migration[7.1]
  def change
    create_table :wallets, id: :uuid do |t|
      t.references :user, null: false, type: :uuid, index: {unique: true}
      t.bigint :balance_cents, null: false, default: 0
      t.string :currency, null: false, default: "USD"
      t.integer :ledger_lock_version, null: false, default: 0
      t.string :status, null: false, default: "active"

      t.timestamps
    end
  end
end
