# frozen_string_literal: true

require "rails_helper"

RSpec.describe Wallet, type: :model do
  let(:user) { create(:user) }
  let(:wallet) { user.wallet }

  it "credits and debits successfully with idempotency" do
    wallet.credit!(amount_cents: 1000, transaction_type: "promo_credit", idempotency_key: "credit-1", metadata: {})
    expect(wallet.reload.balance_cents).to eq(1000)

    tx2 = wallet.debit!(amount_cents: 500, transaction_type: "bet_wager", idempotency_key: "debit-1", metadata: {})
    expect(wallet.reload.balance_cents).to eq(500)

    # Idempotent retry
    wallet.debit!(amount_cents: 500, transaction_type: "bet_wager", idempotency_key: "debit-1", metadata: {})
    expect(wallet.wallet_transactions.count).to eq(2)
    expect(wallet.balance_cents).to eq(500)
    expect(tx2.id).to eq(wallet.wallet_transactions.find_by(idempotency_key: "debit-1").id)
  end

  it "raises when balance would go negative" do
    expect do
      wallet.debit!(amount_cents: 100, transaction_type: "bet_wager", idempotency_key: "fail-1", metadata: {})
    end.to raise_error(StandardError)
  end
end
