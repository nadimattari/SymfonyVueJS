# Executables (local)
DOCKER_COMP = docker compose

# Compose stacks
DEV_COMP  = $(DOCKER_COMP) -f compose.yaml -f compose.dev.yaml
UAT_COMP  = $(DOCKER_COMP) -f compose.yaml -f compose.uat.yaml
PROD_COMP = $(DOCKER_COMP) -f compose.yaml -f compose.prod.yaml

# Shared networks
PUBLIC_NETWORK = internal-public-net

# Dev containers
PHP_CONT  = $(DEV_COMP) exec -T solved-php
NODE_CONT = $(DEV_COMP) exec -T solved-node

# Executables
PHP      = $(PHP_CONT) php
PICO     = $(PHP_CONT) pico
COMPOSER = $(PHP_CONT) composer
SYMFONY  = $(PHP) bin/console
NPM      = $(NODE_CONT) npm

.DEFAULT_GOAL = help
.PHONY        : help dev-config dev-build dev-up dev-down dev-test dev-sh dev-pico dev-composer dev-sf dev-cc uat-config uat-build uat-up uat-down uat-test uat-sh prod-config prod-build prod-network prod-up prod-down prod-test prod-sh npm-install npm-ci npm-lint npm-test npm-build npm-watch

## —— 🎵 🐳 The SolvEd Makefile 🐳 🎵 ——————————————————————————————————
help: ## Outputs this help screen
	@grep -E '(^[a-zA-Z0-9\./_-]+:.*?##.*$$)|(^##)' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*?## "}{printf "\033[32m%-30s\033[0m %s\n", $$1, $$2}' | sed -e 's/\[32m##/[33m/'

## —— Dev 🐳 —————————————————————————————————————————————————————————————————
dev-config: ## Validates the development compose stack
	@$(DEV_COMP) config --quiet

dev-build: ## Builds the development images
	@$(DEV_COMP) build

dev-up: ## Starts the development stack in detached mode
	@$(DEV_COMP) up --detach

dev-down: ## Stops the development stack
	@$(DEV_COMP) down --remove-orphans

dev-test: ## Runs PHPUnit, Pico validation, PHPStan, and formatter check in solved-php
	@$(DEV_COMP) exec -T solved-php php bin/console doctrine:database:create --env=test --if-not-exists
	@$(DEV_COMP) exec -e APP_ENV=test -T solved-php vendor/bin/phpunit
	@$(PICO) validate --strict
	@$(PHP) vendor/bin/phpstan analyse --no-progress
	@$(PHP) vendor/bin/php-cs-fixer fix --dry-run --diff

dev-sh: ## Connects to the development FrankenPHP container
	@$(DEV_COMP) exec solved-php sh

dev-pico: ## Runs pico, example: make dev-pico c='require symfony/orm-pack'
	@$(eval c ?=)
	@$(PICO) $(c)

dev-composer: ## Runs composer (fallback), example: make dev-composer c='req symfony/orm-pack'
	@$(eval c ?=)
	@$(COMPOSER) $(c)

dev-sf: ## Runs a Symfony command, example: make dev-sf c=about
	@$(eval c ?=)
	@$(SYMFONY) $(c)

dev-cc: c=c:c ## Clears the Symfony cache
dev-cc: dev-sf

## —— UAT (RPi) 🍓 ———————————————————————————————————————————————————————————
uat-config: ## Validates the UAT compose stack
	@$(UAT_COMP) config --quiet

uat-build: ## Builds the UAT images
	@$(UAT_COMP) build

uat-up: ## Starts the UAT stack on port 9180
	@$(UAT_COMP) up --detach

uat-down: ## Stops the UAT stack
	@$(UAT_COMP) down --remove-orphans

uat-test: ## Runs PHPUnit in the UAT stack
	@$(UAT_COMP) exec -T solved-php php bin/console doctrine:database:create --env=test --if-not-exists
	@$(UAT_COMP) exec -e APP_ENV=test -T solved-php vendor/bin/phpunit

uat-sh: ## Connects to the UAT FrankenPHP container
	@$(UAT_COMP) exec solved-php sh

## —— Prod 🚀 ————————————————————————————————————————————————————————————————
prod-config: ## Validates the production compose stack
	@$(PROD_COMP) config --quiet

prod-build: ## Builds the production images
	@$(PROD_COMP) build

prod-network: ## Creates the shared public network if missing
	@docker network inspect $(PUBLIC_NETWORK) >/dev/null 2>&1 || \
		docker network create $(PUBLIC_NETWORK)

prod-up: prod-config prod-network ## Starts the production stack
	@$(PROD_COMP) up --detach

prod-down: ## Stops the production stack
	@$(PROD_COMP) down --remove-orphans

prod-test: ## Runs PHPUnit in the production stack
	@$(PROD_COMP) exec -T solved-php php bin/console doctrine:database:create --env=test --if-not-exists
	@$(PROD_COMP) exec -e APP_ENV=test -T solved-php vendor/bin/phpunit

prod-sh: ## Connects to the production FrankenPHP container
	@$(PROD_COMP) exec solved-php sh

## —— Frontend (Vue) 🌊 ——————————————————————————————————————————————————————————————
npm-install: ## Installs frontend dependencies in solved-node
	@$(NODE_CONT) npm install

npm-ci: ## Installs frontend dependencies from the lock file in solved-node
	@$(NODE_CONT) npm ci

npm-lint: ## Runs ESLint in solved-node
	@$(NPM) run lint

npm-test: ## Runs frontend tests in solved-node
	@$(NPM) run test:js

npm-build: ## Builds production assets in solved-node
	@$(NPM) run build

npm-watch: ## Rebuilds assets on change in solved-node
	@$(DEV_COMP) exec solved-node npm run watch
