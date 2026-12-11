# Habit Tracker 🚀

Веб-приложение для отслеживания привычек на React и TypeScript. Привычки хранятся на локальном REST-сервере (json-server), поэтому не пропадают после перезагрузки страницы.

## 🌐 Онлайн-версия

**https://dolmyan.ru/habit-tracker/** (вход без пароля)

## 📸 Скриншоты

| Главная | Привычки |
| --- | --- |
| ![Главная](docs/screenshots/home.png) | ![Привычки](docs/screenshots/habits.png) |

![Статистика](docs/screenshots/stats.png)

| Привычки на телефоне | Статистика на телефоне |
| --- | --- |
| <img src="docs/screenshots/habits-mobile.png" width="260" alt="Привычки на телефоне"> | <img src="docs/screenshots/stats-mobile.png" width="260" alt="Статистика на телефоне"> |

## 🛠 Технологии

- **Frontend:** React 18, TypeScript, React Router 6
- **Стили:** module.scss, CSS-переменные, адаптивная вёрстка (1024 / 768 / 480 / 320 px)
- **Анимации:** Framer Motion
- **Окна подтверждения:** SweetAlert2
- **Иконки:** react-icons
- **Backend:** Node.js + json-server (REST API из файла `db.json`)

## 📦 Функциональность

- Добавление, удаление (с подтверждением) и переименование привычек
- Отметка выполнения: каждое нажатие добавляет 10% прогресса, на 100% привычка помечается выполненной
- Редактирование названия: двойной клик по названию или карандаш, кнопки «Сохранить» и «Отменить», Enter и Escape
- Состояние на `useReducer` и общий контекст `HabitsContext`
- Страница статистики: средний прогресс (круговая диаграмма), выполненные привычки, лучшая привычка, серия успехов, график прогресса по каждой привычке
- Индикатор загрузки, понятное сообщение, если сервер не запущен, и всплывающие уведомления о сохранении
- Адаптивный дизайн для телефона, планшета и компьютера

## 🚀 Запуск проекта

```bash
# Установка зависимостей
npm install

# Терминал 1: сервер данных на http://localhost:3001
npm run server

# Терминал 2: приложение на http://localhost:3000
npm start
```

Вернуть стартовый набор привычек: `npm run reset-db` (при выключенном сервере).

## ☁️ Как устроена онлайн-версия

- `npm run build:online` собирает сайт под адрес `/habit-tracker/`, запросы идут на `/habit-tracker/api`
- `npm run deploy` собирает и копирует статику на сервер в `/var/www/habit-tracker`
- json-server работает на сервере службой systemd ([deploy/habit-tracker.service](deploy/habit-tracker.service)), данные в `/var/lib/habit-tracker/db.json`
- nginx отдаёт сайт и проксирует API ([deploy/nginx-habit-tracker.conf](deploy/nginx-habit-tracker.conf))

## 🔌 API

| Метод  | Адрес          | Что делает                     |
| ------ | -------------- | ------------------------------ |
| GET    | `/habits`      | список привычек                |
| POST   | `/habits`      | добавить привычку              |
| PATCH  | `/habits/:id`  | изменить прогресс или название |
| DELETE | `/habits/:id`  | удалить привычку               |

## 📁 Структура проекта

```
habit-tracker/
├── public/                  # index.html, иконка, логотип
├── src/
│   ├── components/          # Header, HabitButton, HabitForm, HabitList
│   ├── context/             # HabitsContext: общее состояние привычек
│   ├── pages/               # HomePage, HabitsPage, StatsPage
│   ├── reducers/            # habitsReducer
│   ├── services/            # api.ts: запросы к json-server
│   ├── styles/              # global.scss: переменные и базовые стили
│   ├── types/               # типы Habit и HabitAction
│   ├── utils/               # расчёты статистики
│   ├── App.tsx              # маршруты
│   └── index.tsx            # точка входа
├── db.json                  # данные сервера
├── db.seed.json             # стартовые данные
└── package.json
```

## 👨‍💻 Автор

Карапетян Валерий Ервандович, группа ИСиТ-З-23/1, студент СТГАУ, факультет цифровых технологий. Проект выполнен по курсу «Методические указания по разработке веб-приложений».
