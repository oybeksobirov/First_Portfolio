Rails.application.routes.draw do
  
  root "profile#index"

  get "/index", to: "profile#index"
  get "/about", to: "profile#about"
  get "/contactus", to: "profile#contactus"
  get "home/help"
  
  resources :microposts do
    member do
      get :like
    end
  end

  resources :users


  #get 'microposts/:id/like' => 'microposts#like', as: :likeAPost
  
end
