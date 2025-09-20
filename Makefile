.PHONY: setup backend-test frontend-test frontend-lint build docker-up docker-down

setup:
	bin/setup

backend-test:
	cd api && bundle exec standardrb && bundle exec rspec

backend-test-docker:
	bin/test-backend

frontend-lint:
	cd frontend && npm run lint

frontend-test:
	cd frontend && npm run test -- --run

build:
	docker compose build

docker-up:
	docker compose up -d

docker-down:
	docker compose down
