# frozen_string_literal: true

class ResponsibleGamingSetting < ApplicationRecord
  belongs_to :user

  validates :daily_deposit_limit_cents, :daily_bet_limit_cents, :daily_loss_limit_cents,
    numericality: {greater_than: 0}, allow_nil: true
  validates :session_duration_limit_minutes, numericality: {greater_than: 0}, allow_nil: true

  def cooldown_active?
    return false unless self[:cooldown_active]
    return true unless cooldown_ends_at

    cooldown_ends_at.future?
  end

  def limit_enabled?(field)
    public_send(field).present?
  end

  def self_forbidden?(ip_country)
    return false if geo_whitelist.blank? && geo_blacklist.blank?
    return true if geo_blacklist.include?(ip_country)
    return false if geo_whitelist.blank?

    !geo_whitelist.include?(ip_country)
  end
end
