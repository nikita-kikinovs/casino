# frozen_string_literal: true

Rails.application.routes.draw do
  mount Rswag::Ui::Engine => "/api-docs"
  mount Rswag::Api::Engine => "/api-docs"
  devise_for :users,
    defaults: {format: :json},
    path: "api/v1/auth",
    controllers: {
      sessions: "api/v1/auth/sessions",
      registrations: "api/v1/auth/registrations"
    }

  namespace :api do
    namespace :v1 do
      namespace :auth do
        resource :totp, only: %i[create destroy] do
          post :verify, on: :collection
          post :backup_codes, on: :collection
        end
        post :refresh, to: "refresh_tokens#create"
      end

      resource :profile, only: :show
      resource :wallet, only: :show
      resource :dashboard, only: :show, controller: :dashboard

      resources :games, only: %i[index show], param: :slug
      resources :bets, only: %i[index show create] do
        member do
          post :cancel
        end
      end

      get ":locale/api-docs", to: "swagger#index", as: :locale_api_docs
      get "api-docs", to: "swagger#index"
    end
  end

  get "health", to: "health#show"
  get "up" => "rails/health#show", :as => :rails_health_check
end
