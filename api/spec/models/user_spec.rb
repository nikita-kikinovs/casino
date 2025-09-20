# frozen_string_literal: true

require "rails_helper"

RSpec.describe User, type: :model do
  describe "associations" do
    it { is_expected.to have_one(:wallet).dependent(:destroy) }
    it { is_expected.to have_one(:responsible_gaming_setting).dependent(:destroy) }
    it { is_expected.to have_many(:bets).dependent(:nullify) }
    it { is_expected.to have_many(:wallet_transactions).dependent(:nullify) }
  end

  describe "validations" do
    subject { create(:user) }

    it { is_expected.to validate_presence_of(:preferred_locale) }
    it { is_expected.to define_enum_for(:role).with_values(player: 0, admin: 1) }
  end

  describe "#ensure_wallet!" do
    it "creates a wallet after user creation" do
      user = create(:user)
      expect(user.wallet).to be_present
      expect(user.wallet.balance_cents).to eq(0)
    end
  end

  describe "#enable_totp!" do
    it "generates an otp secret and awaits verification" do
      user = create(:user)
      user.enable_totp!

      expect(user.otp_secret).to be_present
      expect(user.otp_enabled).to be(false)
      expect(user.otp_verified_at).to be_nil
    end
  end
end
