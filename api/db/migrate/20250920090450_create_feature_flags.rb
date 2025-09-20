# frozen_string_literal: true

class CreateFeatureFlags < ActiveRecord::Migration[7.1]
  def change
    create_table :feature_flags, id: :uuid do |t|
      t.string :key, null: false
      t.string :name, null: false
      t.boolean :enabled, null: false, default: false
      t.integer :rollout_percentage, null: false, default: 0
      t.jsonb :metadata, null: false, default: {}

      t.timestamps
    end

    add_index :feature_flags, :key, unique: true
  end
end
