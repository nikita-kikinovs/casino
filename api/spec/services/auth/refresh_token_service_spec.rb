# frozen_string_literal: true

require "rails_helper"

RSpec.describe Auth::RefreshTokenService do
  let(:user) { create(:user) }
  let(:client_identifier) { "test-client" }
  let(:bundle) do
    described_class.issue!(
      user: user,
      client_identifier: client_identifier,
      ip: "127.0.0.1",
      user_agent: "RSpec"
    )
  end

  it "issues refresh and csrf tokens" do
    expect(bundle[:refresh_token]).to be_present
    expect(bundle[:csrf_token]).to be_present

    record = UserRefreshToken.find_by(token_digest: UserRefreshToken.digest_for(bundle[:refresh_token]))
    expect(record).to be_present
    expect(record.matches?(bundle[:refresh_token])).to be true
    expect(record.matches_csrf?(bundle[:csrf_token])).to be true
  end

  it "rotates tokens in place" do
    bundle
    record = user.user_refresh_tokens.last
    original_digest = record.token_digest

    result = nil
    expect do
      result = described_class.rotate!(
        refresh_token: bundle[:refresh_token],
        user: user,
        client_identifier: client_identifier,
        ip: "127.0.0.1",
        user_agent: "RSpec"
      )
    end.not_to change(UserRefreshToken, :count)

    expect(result[:refresh_token]).to be_present
    expect(result[:refresh_token]).not_to eq(bundle[:refresh_token])

    record.reload
    expect(record.token_digest).not_to eq(original_digest)
    expect(record.matches?(result[:refresh_token])).to be true
    expect(record.matches_csrf?(result[:csrf_token])).to be true
  end
end
