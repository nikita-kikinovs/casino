# frozen_string_literal: true

class User < ApplicationRecord
  devise :database_authenticatable, :registerable,
    :recoverable, :rememberable, :validatable,
    :confirmable, :lockable, :trackable,
    :jwt_authenticatable, jwt_revocation_strategy: JwtDenylist

  enum role: {player: 0, admin: 1}

  has_one :wallet, dependent: :destroy
  has_one :responsible_gaming_setting, dependent: :destroy
  has_many :game_sessions, dependent: :nullify
  has_many :bets, dependent: :nullify
  has_many :wallet_transactions, dependent: :nullify
  has_many :user_refresh_tokens, dependent: :destroy

  after_create :ensure_wallet!
  after_create :ensure_responsible_gaming_setting
  before_create :ensure_jwt_jti

  scope :active, -> { where(self_excluded: false) }

  validates :preferred_locale, presence: true
  validates :role, presence: true

  def otp_required_for_login?
    otp_enabled?
  end

  def enable_totp!
    update!(otp_secret: ROTP::Base32.random_base32, otp_enabled: false, otp_verified_at: nil)
  end

  def disable_totp!
    update!(otp_secret: nil, otp_enabled: false, totp_backup_codes: [])
  end

  def verify_totp!(code)
    return false unless otp_secret?

    totp = ROTP::TOTP.new(otp_secret, issuer: ENV.fetch("TOTP_ISSUER", "CasinoAPI"))
    if totp.verify(code, drift_behind: 30)
      update!(otp_verified_at: Time.current)
      true
    else
      false
    end
  end

  def generate_backup_codes!
    codes = Array.new(10) { SecureRandom.hex(4) }
    update!(totp_backup_codes: codes)
    codes
  end

  def consume_backup_code!(code)
    return false unless totp_backup_codes.include?(code)

    remaining = totp_backup_codes - [code]
    update!(totp_backup_codes: remaining)
    true
  end

  def ensure_wallet!
    wallet || create_wallet!
  end

  def ensure_responsible_gaming_setting
    responsible_gaming_setting || create_responsible_gaming_setting!
  end

  def active_for_authentication?
    super && !self_excluded?
  end

  def inactive_message
    return super unless self_excluded?

    :self_excluded
  end

  def jwt_payload
    base_payload = defined?(super) ? super : {}
    base_payload.merge(
      role: role,
      otp_enabled: otp_enabled?,
      jti: jwt_jti
    )
  end

  def rotate_jwt_jti!
    update!(jwt_jti: SecureRandom.uuid)
  end

  private

  def ensure_jwt_jti
    self.jwt_jti ||= SecureRandom.uuid
  end
end
