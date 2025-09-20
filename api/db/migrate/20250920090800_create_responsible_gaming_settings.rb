# frozen_string_literal: true

class CreateResponsibleGamingSettings < ActiveRecord::Migration[7.1]
  def change
    create_table :responsible_gaming_settings, id: :uuid do |t|
      t.references :user, null: false, type: :uuid, index: {unique: true}
      t.bigint :daily_deposit_limit_cents
      t.bigint :daily_bet_limit_cents
      t.bigint :daily_loss_limit_cents
      t.integer :session_duration_limit_minutes
      t.boolean :cooldown_active, null: false, default: false
      t.datetime :cooldown_ends_at
      t.datetime :self_exclusion_expires_at
      t.string :geo_whitelist, array: true, default: []
      t.string :geo_blacklist, array: true, default: []
      t.jsonb :metadata, null: false, default: {}

      t.timestamps
    end
  end
end
