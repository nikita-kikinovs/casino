# frozen_string_literal: true

class Game < ApplicationRecord
  GAME_TYPES = %w[slots roulette blackjack other].freeze

  belongs_to :feature_flag, optional: true
  has_many :game_sessions, dependent: :destroy
  has_many :bets, through: :game_sessions

  validates :name, :slug, :game_type, presence: true
  validates :game_type, inclusion: {in: GAME_TYPES}
  validates :slug, uniqueness: true
  validates :rtp, numericality: {greater_than: 0, less_than_or_equal_to: 100}

  before_validation :ensure_slug

  scope :enabled, -> { where(enabled: true) }

  def enabled_for?(user)
    return enabled? unless feature_flag

    feature_flag.active_for?(user)
  end

  private

  def ensure_slug
    self.slug = name.to_s.parameterize if slug.blank? && name.present?
  end
end
