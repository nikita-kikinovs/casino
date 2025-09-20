# frozen_string_literal: true

require "rails_helper"

RSpec.describe Bets::PlaceBet do
  let(:user) { create(:user) }
  let(:game) { create(:game) }
  let(:session) { create(:game_session, user: user, game: game) }

  before do
    user.wallet.credit!(amount_cents: 10_000, transaction_type: "seed", idempotency_key: SecureRandom.uuid, metadata: {})
  end

  it "creates a bet and debits the wallet" do
    bet = described_class.new(
      user: user,
      game_session: session,
      amount_cents: 2000,
      odds: 1.5,
      rtp: 96.5,
      metadata: {},
      idempotency_key: "bet-1"
    ).call

    expect(bet).to be_persisted
    expect(user.wallet.reload.balance_cents).to eq(8000)
  end

  it "is idempotent" do
    params = {
      user: user,
      game_session: session,
      amount_cents: 2000,
      odds: 1.5,
      rtp: 96.5,
      metadata: {},
      idempotency_key: "bet-dup"
    }

    bet1 = described_class.new(**params).call
    bet2 = described_class.new(**params).call

    expect(bet1.id).to eq(bet2.id)
    expect(user.wallet.reload.balance_cents).to eq(8000)
  end
end
