# frozen_string_literal: true

class CreateGameSessions < ActiveRecord::Migration[7.1]
  def change
    create_table :game_sessions, id: :uuid do |t|
      t.references :game, null: false, type: :uuid
      t.references :user, null: false, type: :uuid
      t.string :server_seed, null: false
      t.string :client_seed, null: false
      t.bigint :nonce, null: false, default: 0
      t.string :status, null: false, default: "active"
      t.jsonb :metadata, null: false, default: {}
      t.datetime :started_at, null: false
      t.datetime :ended_at

      t.timestamps
    end

    add_index :game_sessions, %i[user_id created_at]
    add_index :game_sessions, %i[game_id status]
    add_index :game_sessions, %i[server_seed client_seed], unique: true
  end
end
