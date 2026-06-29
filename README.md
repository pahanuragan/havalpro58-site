# HAVAL PRO

Информационный промо-сайт дилера HAVAL PRO на `Next.js`, `TypeScript` и `Tailwind CSS`.

Репозиторий содержит код сайта, интерфейсы, тексты, изображения и конфигурацию проекта.
Тяжелые видеофайлы `.mp4` исключены из GitHub и хранятся отдельно.

## Разделы сайта

- `/`
- `/h3`
- `/h5`
- `/h7`
- `/h9`
- `/benefits`
- `/credit`
- `/trade-in`
- `/test-drive`
- `/contacts`

## Локальный запуск

```bash
npm install
npm run dev
```

Сайт откроется по адресу:

```bash
http://localhost:3000
```

## Продакшн-сборка

```bash
npm run build
npm start
```

## Переменные окружения

Для Яндекс.Метрики можно использовать переменную:

```bash
NEXT_PUBLIC_YANDEX_METRIKA_ID=110065909
```

Если переменная не используется, метрика может быть подключена напрямую через код в `layout`.

## Публикация на сервер

Обычный порядок обновления проекта на сервере:

```bash
npm install
npm run build
pm2 restart haval90
```

## GitHub

Репозиторий проекта:

```bash
https://github.com/pahanuragan/havalpro58-site
```
