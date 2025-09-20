# frozen_string_literal: true

class UserSerializer
  include JSONAPI::Serializer

  set_type :user

  attributes :email, :role, :otp_enabled, :preferred_locale, :self_excluded, :confirmed_at, :created_at, :updated_at

  attribute :wallet do |user|
    next unless user.wallet

    {
      id: user.wallet.id,
      balance_cents: user.wallet.balance_cents,
      currency: user.wallet.currency
    }
  end

  attribute :responsible_gaming do |user|
    next unless user.responsible_gaming_setting

    setting = user.responsible_gaming_setting
    {
      daily_deposit_limit_cents: setting.daily_deposit_limit_cents,
      daily_bet_limit_cents: setting.daily_bet_limit_cents,
      daily_loss_limit_cents: setting.daily_loss_limit_cents,
      session_duration_limit_minutes: setting.session_duration_limit_minutes,
      cooldown_active: setting.cooldown_active,
      cooldown_ends_at: setting.cooldown_ends_at,
      self_exclusion_expires_at: setting.self_exclusion_expires_at
    }
  end
end
