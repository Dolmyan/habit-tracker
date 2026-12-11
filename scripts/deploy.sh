#!/usr/bin/env bash
# Выкладка сайта на сервер: сборка под адрес /habit-tracker и копирование статики.
# Сервер данных (json-server) работает отдельной службой habit-tracker, данные в /var/lib/habit-tracker/db.json.
set -euo pipefail
HOST="${DEPLOY_HOST:-dolmyan}"
cd "$(dirname "$0")/.."

npm run build:online
rsync -az --delete build/ "$HOST:/var/www/habit-tracker/"
rm -rf build
echo "Готово: https://dolmyan.ru/habit-tracker/"
