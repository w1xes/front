# Залікова робота — «Світлофор F1»

Розширення проєкту «Світлофор» (CP7) захищеною сторінкою F1.

## Опублікована версія

<https://w1xes.github.io/front/>

Сторінка «Світлофор F1» (<https://w1xes.github.io/front/f1-traffic-light>)
відкривається лише після входу.

## Маршрути

| Маршрут | Доступ |
|---|---|
| `/`, `/login`, `/traffic-light`, `/stats` | публічні |
| `/control`, `/f1-traffic-light` | лише після входу (`RequireAuth`) |
| `*` | сторінка 404 |

## Світлофор F1

- Стани «Стоп» і «Старт» зберігаються в `TrafficLightsProvider`
  (логіка в `src/context/useF1Signal.js`).
- Сигнал змінюється автоматично кожні 10 секунд і кнопкою; після натискання
  відлік починається заново.
- Поки авто-світлофор зелений, F1 примусово показує «Стоп», а кнопка
  заблокована (`isF1Locked`).

Навчальні облікові дані описані в `src/auth/mockUsers.js`. Це не секрет.
Захист маршруту є клієнтською поведінкою: GAS `/exec` нікого не авторизує.

## Публікація

GitHub Pages через `.github/workflows/deploy-pages.yml` у корені репозиторію.

1. Settings → Pages → Source: **GitHub Actions**.
2. Settings → Secrets and variables → Actions → Variables: `VITE_GAS_API_URL`.
3. Push у `main` запускає збірку й публікацію.

Копія `index.html` під іменем `404.html` дозволяє відкривати маршрути за прямим
URL. URL GAS потрапляє в опублікований JavaScript, тому його бачить кожен.

## Запуск React-застосунку

```sh
npm install
Copy-Item .env.example .env.local
# Укажіть URL розгортання Apps Script /exec у .env.local.
npm run dev
```

URL розгортання є публічною клієнтською конфігурацією, а не секретом.
Не додавайте Spreadsheet ID до frontend.

## Налаштування GAS

1. Створіть Google Sheet з аркушем `TRAFFIC_LIGHTS` і стовпцями `id`,
   `current_signal`. Додайте рядок `main | red`.
2. У Apps Script додайте код із `gas/Code.gs`.
3. Створіть Script Property `DB_SPREADSHEET_ID` зі значенням Spreadsheet ID.
4. Створіть версійне розгортання Web App із доступом, який дозволяє браузерному
   застосунку виконувати запити. Використовуйте URL, що закінчується на `/exec`.
5. Запишіть URL у `VITE_GAS_API_URL` файлу `.env.local` і перезапустіть Vite.

## Контракт API

- `GET /exec?action=list` повертає `{ ok, data: { trafficLights }, error }`.
- `POST /exec` приймає JSON-текст із `Content-Type: text/plain;charset=utf-8`
  та `{ action: "updateState", id, currentSignal }`.
- Сервер зберігає тільки `id` і `currentSignal`; таймер, лічильники, орієнтація
  та режим залишаються в пам'яті React.
- Межа клієнтського API — `src/api/trafficLightsApi.js`. Запис виконується лише
  після натискання **Зберегти поточний сигнал**; автоматичний таймер не створює
  запитів на запис.

GAS Web App є мінімальним навчальним прикладом і не забезпечує виробничу
автентифікацію чи авторизацію.

## Система візуальних правил

| Роль | Шаблон |
|---|---|
| тло сторінки | `bg-base-200` |
| поверхня вмісту | `card bg-base-100 shadow-sm` |
| основна дія | `btn btn-primary` |
| другорядна дія | `btn btn-outline` |
| зупинка | `btn btn-error btn-outline` |
| стани запиту | `AsyncStatus`: `alert-info` + `loading`, `alert-success`, `alert-error` |
| позначка стану | `badge` |
| статистика | `stats stats-vertical lg:stats-horizontal` |

Класи кольорів сигналів задані повними рядками в `SIGNAL_STYLES`
(`src/components/constants.js`). Компоненти інтерфейсу лише відображають стан:
таймер, активний сигнал і запити до GAS належать `TrafficLightsProvider`.

## Перевірка

```sh
npm run lint
npm run build
```
