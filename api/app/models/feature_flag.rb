# frozen_string_literal: true

require "zlib"

class FeatureFlag < ApplicationRecord
  has_many :games

  validates :key, presence: true, uniqueness: true
  validates :name, presence: true
  validates :rollout_percentage, numericality: {greater_than_or_equal_to: 0, less_than_or_equal_to: 100}

  scope :enabled, -> { where(enabled: true) }

  def active_for?(user)
    return enabled? if rollout_percentage >= 100
    return false unless enabled?
    return false if user.nil?

    (Zlib.crc32("#{key}:#{user.id}") % 100) < rollout_percentage
  end
end
