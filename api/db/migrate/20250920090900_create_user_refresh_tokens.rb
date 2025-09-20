# frozen_string_literal: true

class CreateUserRefreshTokens < ActiveRecord::Migration[7.1]
  def change
    create_table :user_refresh_tokens, id: :uuid do |t|
      t.references :user, null: false, type: :uuid
      t.string :token_digest, null: false
      t.string :csrf_token_digest, null: false
      t.string :client_identifier, null: false
      t.datetime :expires_at, null: false
      t.datetime :revoked_at
      t.inet :last_sign_in_ip
      t.string :user_agent

      t.timestamps
    end

    add_index :user_refresh_tokens, %i[user_id client_identifier], unique: true, name: "index_refresh_tokens_on_user_and_client"
    add_index :user_refresh_tokens, :token_digest, unique: true
    add_index :user_refresh_tokens, :csrf_token_digest, unique: true
  end
end
