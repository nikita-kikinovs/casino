# frozen_string_literal: true

ActiveRecord::Base.transaction do
  puts "Seeding users..."
  admin = User.find_or_initialize_by(email: "admin@casino.local")
  if admin.new_record?
    admin.password = "Password123!"
    admin.password_confirmation = "Password123!"
    admin.role = :admin
    admin.confirmed_at = Time.current
    admin.save!
  end

  player = User.find_or_initialize_by(email: "player@casino.local")
  if player.new_record?
    player.password = "Password123!"
    player.password_confirmation = "Password123!"
    player.role = :player
    player.confirmed_at = Time.current
    player.save!
  end

  [admin, player].each(&:ensure_wallet!)
  [admin, player].each(&:ensure_responsible_gaming_setting)

  puts "Seeding feature flags and games..."
  flagship_slots = FeatureFlag.find_or_create_by!(
    key: "slots_enabled",
    name: "Slots Game",
    enabled: true,
    rollout_percentage: 100
  )

  games = [
    {name: "Lucky Sevens", slug: "lucky-sevens", game_type: "slots", feature_flag: flagship_slots},
    {name: "Roulette Royale", slug: "roulette-royale", game_type: "roulette"},
    {name: "Blackjack Pro", slug: "blackjack-pro", game_type: "blackjack"}
  ]

  games.each do |attrs|
    Game.find_or_create_by!(slug: attrs[:slug]) do |game|
      game.assign_attributes(attrs.merge(rtp: 97.5))
    end
  end

  puts "Creating sample game session and bet..."
  game = Game.find_by!(slug: "lucky-sevens")
  player.wallet.credit!(
    amount_cents: 10_000,
    transaction_type: "seed_credit",
    metadata: {reason: "demo seed"},
    idempotency_key: SecureRandom.uuid
  )

  session = GameSession.create!(
    user: player,
    game: game
  )

  Bets::PlaceBet.new(
    user: player,
    game_session: session,
    amount_cents: 1_000,
    odds: 1.5,
    rtp: 96.5,
    metadata: {demo: true},
    idempotency_key: SecureRandom.uuid
  ).call

  puts "Seed complete."
end
