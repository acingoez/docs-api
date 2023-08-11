![build status](https://gitlab.autohaus-royal.de/development/<project_name>/badges/main/pipeline.svg?ignore_skipped=true)

## Description

API for <Project Name>

## Pre-requisite

1. [<Project Name> Project](https://gitlab.autohaus-royal.de/development/<project_name>)

## Setup

1. Make copy of **.env.example** and rename to **.env**
2. You can change parameters of environment variables (optional)
3. Ensure proper docker setup
    ```bash
    # check docker swarm
    docker node ls

    # if docker swarm not initialized
    docker swarm init

    # check db network exists
    docker network ls --filter name=ahr-service-network --filter scope=swarm --filter driver=overlay

    # create network of not found
    docker network create --driver=overlay --scope=swarm --attachable ahr-service-network
    ```
4. Run following commands in Terminal to prepare project

    ```bash
    # Install packages
    yarn install

    # Install hooks
    yarn prepare

    # Build dist (required for migration)
    yarn build
    # OR
    docker exec -it <project_name>-app-1 build
    ```

5. Running Project
    ```bash
    # Start docker to setup database
    docker compose -p <project_name> up -d
    ```
    > NOTE: You can also use starting in production mode (look below)

6. Database Migration
    ```bash
    # Run migrations
    yarn typeorm:run-migrations
    # OR
    docker exec -it <project_name>-app-1 yarn typeorm:run-migrations
    ```

## Running the app

### Development environment with Docker

```bash
docker compose -p <project_name> up -d
```

### Development environment without Docker
```bash
yarn run start:dev
```

### Production environment locally
```bash
env $(cat .env | grep ^[A-Z] | xargs) docker stack deploy --with-registry-auth -c deploy/docker-compose-base.yml -c docker-compose-stack.yml <project_name>
```

## Migration
1. Generate Migration
    ```bash
    # Run migrations
    yarn build
    yarn typeorm:generate-migration <Name>
    # OR
    docker exec -it <project_name>-app-1 yarn build
    docker exec -it <project_name>-app-1 yarn typeorm:generate-migration <Name>
    ```

## Linter
1. Check linter
    ```bash
    yarn run lint
    ```
2. Linter autofix
    ```bash
    yarn run lint:fix
    ```

## Test
1. Unit Tests
    ```bash
    yarn run test
    ```
2. E2E Test
    ```bash
    yarn run test:e2e
    ```
3. Test Coverage
    ```bash
    yarn run test:cov
    ```
