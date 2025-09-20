# frozen_string_literal: true

module Auth
  module Errors
    class InvalidRefreshToken < StandardError; end
    class ExpiredRefreshToken < StandardError; end
    class MissingTotp < StandardError; end
    class InvalidTotp < StandardError; end
  end
end
