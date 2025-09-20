# frozen_string_literal: true

require "digest"

class UserRefreshToken < ApplicationRecord
  belongs_to :user

  validates :token_digest, presence: true, uniqueness: true
  validates :csrf_token_digest, presence: true, uniqueness: true
  validates :client_identifier, presence: true
  validates :expires_at, presence: true

  scope :active, -> { where(revoked_at: nil).where("expires_at > ?", Time.current) }

  def self.digest_for(token)
    Digest::SHA256.hexdigest(token)
  end

  def revoke!
    update!(revoked_at: Time.current)
  end

  def active?
    revoked_at.nil? && expires_at.future?
  end

  def matches?(token)
    token_digest == self.class.digest_for(token)
  end

  def matches_csrf?(token)
    csrf_token_digest == self.class.digest_for(token)
  end
end
