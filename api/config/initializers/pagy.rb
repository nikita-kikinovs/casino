# frozen_string_literal: true

require "pagy"
require "pagy/extras/metadata"

Pagy::DEFAULT[:items] = 25
Pagy::DEFAULT[:max_items] = 100
