# frozen_string_literal: true

class Current < ActiveSupport::CurrentAttributes
  attribute :request_id, :user, :ip_address

  resets { Time.zone = "UTC" }
end
