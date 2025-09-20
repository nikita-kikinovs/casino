# frozen_string_literal: true

class CreateBets < ActiveRecord::Migration[7.1]
  def change
    create_table :bets, id: :uuid do |t|
      t.references :game_session, null: false, type: :uuid
      t.references :user, null: false, type: :uuid
      t.references :wallet, null: false, type: :uuid
      t.bigint :amount_cents, null: false
      t.string :currency, null: false, default: "USD"
      t.decimal :odds, precision: 8, scale: 4, null: false, default: 1.0
      t.decimal :rtp, precision: 5, scale: 2
      t.bigint :payout_cents, null: false, default: 0
      t.string :status, null: false, default: "pending"
      t.string :result
      t.string :idempotency_key, null: false
      t.jsonb :metadata, null: false, default: {}
      t.datetime :placed_at, null: false
      t.datetime :settled_at

      t.timestamps
    end

    add_index :bets, :idempotency_key, unique: true
    add_index :bets, %i[user_id created_at]
    add_index :bets, %i[wallet_id created_at]
    add_index :bets, %i[game_session_id status]
  end
end
