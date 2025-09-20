# This file is auto-generated from the current state of the database. Instead
# of editing this file, please use the migrations feature of Active Record to
# incrementally modify your database, and then regenerate this schema definition.
#
# This file is the source Rails uses to define your schema when running `bin/rails
# db:schema:load`. When creating a new database, `bin/rails db:schema:load` tends to
# be faster and is potentially less error prone than running all of your
# migrations from scratch. Old migrations may fail to apply correctly if those
# migrations use external dependencies or application code.
#
# It's strongly recommended that you check this file into your version control system.

ActiveRecord::Schema[7.1].define(version: 2025_09_20_091000) do
  # These are extensions that must be enabled in order to support this database
  enable_extension "pgcrypto"
  enable_extension "plpgsql"
  enable_extension "uuid-ossp"

  create_table "bets", id: :uuid, default: -> { "gen_random_uuid()" }, force: :cascade do |t|
    t.uuid "game_session_id", null: false
    t.uuid "user_id", null: false
    t.uuid "wallet_id", null: false
    t.bigint "amount_cents", null: false
    t.string "currency", default: "USD", null: false
    t.decimal "odds", precision: 8, scale: 4, default: "1.0", null: false
    t.decimal "rtp", precision: 5, scale: 2
    t.bigint "payout_cents", default: 0, null: false
    t.string "status", default: "pending", null: false
    t.string "result"
    t.string "idempotency_key", null: false
    t.jsonb "metadata", default: {}, null: false
    t.datetime "placed_at", null: false
    t.datetime "settled_at"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["game_session_id", "status"], name: "index_bets_on_game_session_id_and_status"
    t.index ["game_session_id"], name: "index_bets_on_game_session_id"
    t.index ["idempotency_key"], name: "index_bets_on_idempotency_key", unique: true
    t.index ["user_id", "created_at"], name: "index_bets_on_user_id_and_created_at"
    t.index ["user_id"], name: "index_bets_on_user_id"
    t.index ["wallet_id", "created_at"], name: "index_bets_on_wallet_id_and_created_at"
    t.index ["wallet_id"], name: "index_bets_on_wallet_id"
  end

  create_table "feature_flags", id: :uuid, default: -> { "gen_random_uuid()" }, force: :cascade do |t|
    t.string "key", null: false
    t.string "name", null: false
    t.boolean "enabled", default: false, null: false
    t.integer "rollout_percentage", default: 0, null: false
    t.jsonb "metadata", default: {}, null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["key"], name: "index_feature_flags_on_key", unique: true
  end

  create_table "game_sessions", id: :uuid, default: -> { "gen_random_uuid()" }, force: :cascade do |t|
    t.uuid "game_id", null: false
    t.uuid "user_id", null: false
    t.string "server_seed", null: false
    t.string "client_seed", null: false
    t.bigint "nonce", default: 0, null: false
    t.string "status", default: "active", null: false
    t.jsonb "metadata", default: {}, null: false
    t.datetime "started_at", null: false
    t.datetime "ended_at"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["game_id", "status"], name: "index_game_sessions_on_game_id_and_status"
    t.index ["game_id"], name: "index_game_sessions_on_game_id"
    t.index ["server_seed", "client_seed"], name: "index_game_sessions_on_server_seed_and_client_seed", unique: true
    t.index ["user_id", "created_at"], name: "index_game_sessions_on_user_id_and_created_at"
    t.index ["user_id"], name: "index_game_sessions_on_user_id"
  end

  create_table "games", id: :uuid, default: -> { "gen_random_uuid()" }, force: :cascade do |t|
    t.string "name", null: false
    t.string "slug", null: false
    t.string "game_type", null: false
    t.decimal "rtp", precision: 5, scale: 2, default: "96.5", null: false
    t.jsonb "metadata", default: {}, null: false
    t.boolean "enabled", default: true, null: false
    t.uuid "feature_flag_id"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["feature_flag_id"], name: "index_games_on_feature_flag_id"
    t.index ["game_type"], name: "index_games_on_game_type"
    t.index ["slug"], name: "index_games_on_slug", unique: true
  end

  create_table "jwt_denylist", id: :uuid, default: -> { "gen_random_uuid()" }, force: :cascade do |t|
    t.string "jti", null: false
    t.datetime "exp", null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["exp"], name: "index_jwt_denylist_on_exp"
    t.index ["jti"], name: "index_jwt_denylist_on_jti", unique: true
  end

  create_table "responsible_gaming_settings", id: :uuid, default: -> { "gen_random_uuid()" }, force: :cascade do |t|
    t.uuid "user_id", null: false
    t.bigint "daily_deposit_limit_cents"
    t.bigint "daily_bet_limit_cents"
    t.bigint "daily_loss_limit_cents"
    t.integer "session_duration_limit_minutes"
    t.boolean "cooldown_active", default: false, null: false
    t.datetime "cooldown_ends_at"
    t.datetime "self_exclusion_expires_at"
    t.string "geo_whitelist", default: [], array: true
    t.string "geo_blacklist", default: [], array: true
    t.jsonb "metadata", default: {}, null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["user_id"], name: "index_responsible_gaming_settings_on_user_id", unique: true
  end

  create_table "user_refresh_tokens", id: :uuid, default: -> { "gen_random_uuid()" }, force: :cascade do |t|
    t.uuid "user_id", null: false
    t.string "token_digest", null: false
    t.string "csrf_token_digest", null: false
    t.string "client_identifier", null: false
    t.datetime "expires_at", null: false
    t.datetime "revoked_at"
    t.inet "last_sign_in_ip"
    t.string "user_agent"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["csrf_token_digest"], name: "index_user_refresh_tokens_on_csrf_token_digest", unique: true
    t.index ["token_digest"], name: "index_user_refresh_tokens_on_token_digest", unique: true
    t.index ["user_id", "client_identifier"], name: "index_refresh_tokens_on_user_and_client", unique: true
    t.index ["user_id"], name: "index_user_refresh_tokens_on_user_id"
  end

  create_table "users", id: :uuid, default: -> { "gen_random_uuid()" }, force: :cascade do |t|
    t.string "email", default: "", null: false
    t.string "encrypted_password", default: "", null: false
    t.string "reset_password_token"
    t.datetime "reset_password_sent_at"
    t.datetime "remember_created_at"
    t.integer "sign_in_count", default: 0, null: false
    t.datetime "current_sign_in_at"
    t.datetime "last_sign_in_at"
    t.string "current_sign_in_ip"
    t.string "last_sign_in_ip"
    t.string "confirmation_token"
    t.datetime "confirmed_at"
    t.datetime "confirmation_sent_at"
    t.string "unconfirmed_email"
    t.integer "failed_attempts", default: 0, null: false
    t.string "unlock_token"
    t.datetime "locked_at"
    t.integer "role", default: 0, null: false
    t.boolean "otp_enabled", default: false, null: false
    t.string "otp_secret"
    t.datetime "otp_verified_at"
    t.string "totp_backup_codes", default: [], array: true
    t.string "jwt_jti"
    t.string "preferred_locale", default: "en", null: false
    t.boolean "self_excluded", default: false, null: false
    t.datetime "last_active_at"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["confirmation_token"], name: "index_users_on_confirmation_token", unique: true
    t.index ["email"], name: "index_users_on_email", unique: true
    t.index ["jwt_jti"], name: "index_users_on_jwt_jti", unique: true
    t.index ["reset_password_token"], name: "index_users_on_reset_password_token", unique: true
    t.index ["unlock_token"], name: "index_users_on_unlock_token", unique: true
  end

  create_table "wallet_transactions", id: :uuid, default: -> { "gen_random_uuid()" }, force: :cascade do |t|
    t.uuid "wallet_id", null: false
    t.uuid "user_id", null: false
    t.uuid "bet_id"
    t.string "transaction_type", null: false
    t.string "entry_type", null: false
    t.bigint "amount_cents", null: false
    t.string "currency", default: "USD", null: false
    t.string "status", default: "pending", null: false
    t.string "idempotency_key", null: false
    t.jsonb "metadata", default: {}, null: false
    t.datetime "processed_at"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["bet_id"], name: "index_wallet_transactions_on_bet_id"
    t.index ["idempotency_key"], name: "index_wallet_transactions_on_idempotency_key", unique: true
    t.index ["user_id", "created_at"], name: "index_wallet_transactions_on_user_id_and_created_at"
    t.index ["user_id"], name: "index_wallet_transactions_on_user_id"
    t.index ["wallet_id", "created_at"], name: "index_wallet_transactions_on_wallet_id_and_created_at"
    t.index ["wallet_id"], name: "index_wallet_transactions_on_wallet_id"
  end

  create_table "wallets", id: :uuid, default: -> { "gen_random_uuid()" }, force: :cascade do |t|
    t.uuid "user_id", null: false
    t.bigint "balance_cents", default: 0, null: false
    t.string "currency", default: "USD", null: false
    t.integer "ledger_lock_version", default: 0, null: false
    t.string "status", default: "active", null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["user_id"], name: "index_wallets_on_user_id", unique: true
  end

end
