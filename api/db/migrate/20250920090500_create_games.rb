# frozen_string_literal: true

class CreateGames < ActiveRecord::Migration[7.1]
  def change
    create_table :games, id: :uuid do |t|
      t.string :name, null: false
      t.string :slug, null: false
      t.string :game_type, null: false
      t.decimal :rtp, precision: 5, scale: 2, null: false, default: 96.50
      t.jsonb :metadata, null: false, default: {}
      t.boolean :enabled, null: false, default: true
      t.references :feature_flag, type: :uuid

      t.timestamps
    end

    add_index :games, :slug, unique: true
    add_index :games, :game_type
  end
end
