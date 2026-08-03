# SPA «Грузовые аукционы»

Frontend для работы с грузовыми аукционами по OpenAPI-схеме `openapi.auctions.v0.json`.

![Список аукционов — скриншот приложения](./preview-picture.png)

## Стек

- React 19, TypeScript, Vite
- TanStack Router, TanStack Query
- React Hook Form + Zod
- MSW (моки API с изменяемым состоянием)
- HeroUI v3, Tailwind CSS v4
- Zustand (toast UI-state)
- Feature-Sliced Design

## Быстрый старт

```bash
npm install
npm run dev
```

Приложение: [http://localhost:3000](http://localhost:3000)

MSW подключается автоматически во всех окружениях (backend отсутствует). Отключить: `VITE_ENABLE_MSW=false`.

## Скрипты

| Команда | Описание |
|---|---|
| `npm run dev` | Dev-сервер |
| `npm run build` | Typecheck + production-сборка |
| `npm run preview` | Просмотр production-сборки |
| `npm run test` | Unit-тесты (Vitest) |
| `npm run test:watch` | Тесты в watch-режиме |
| `npm run typecheck` | Проверка типов |
| `npm run lint` | ESLint |
| `npm run openapi` | Регенерация клиента из OpenAPI |

## Маршруты

| URL | Страница |
|---|---|
| `/auctions` | Список аукционов с фильтрами и пагинацией |
| `/auctions/:uuid` | Детальная карточка |
| `/auctions/:uuid/bet` | Форма установки ставки |
| `/auctions/:uuid/bets` | История ставок |

Фильтры списка синхронизированы с URL search params (Zod + fallback-значения).

## Структура (FSD)

```
src/
  app/          — провайдеры, роутер, query client
  pages/        — композиция страниц
  widgets/      — крупные блоки UI
  features/     — пользовательские сценарии (фильтры, ставка)
  entities/     — Auction, Bet
  shared/       — api, ui, lib, styles
  openapi/      — сгенерированный API-клиент
```

## Что проверялось вручную

### Список аукционов
- [x] Загрузка, skeleton, empty, error + retry
- [x] Пагинация (без 404 при смене страницы)
- [x] Фильтры в URL, сброс, quick-фильтры
- [x] Prefetch detail по hover
- [x] CTA на карточках (ставка / история / disabled)

### Детальная страница
- [x] Все секции (маршрут, груз, организатор, оплата, торги)
- [x] Ограничения DTO: `can_set_bet`, `hide_bets_history`, скрытие адресов
- [x] Кнопки «Сделать ставку» / «История ставок»

### Установка ставки
- [x] Валидация min/max/step/available (Up/Down)
- [x] Успех → toast + редирект на detail + обновление MSW-store
- [x] 422 → ошибки под полем
- [x] Блокировка при `can_set_bet: false`

### История ставок
- [x] Список ставок, участники, цены с/без НДС
- [x] Победитель, отменённые ставки с причиной
- [x] Empty state
- [x] Скрытая история (`hide_bets_history`)

### Тестовые UUID (моки)

| UUID (конец) | Сценарий |
|---|---|
| `...440002` | Up-аукцион, 2 ставки, пользователь лидирует |
| `...440006` | Скрытая история ставок |
| `...440009` | Нет ставок (empty) |
| `...440010` | Отменённая ставка с причиной |

## Unit-тесты

Покрыта чистая логика:

- `parseAuctionListSearch` — парсинг и fallback search params
- `mapSearchToListRequest` — сборка тела POST `/auctions/list`
- `createSetBetSchema` — валидация цены ставки
- `isStepValid` — проверка шага

## Документация по AI

См. [AI_USAGE.md](./AI_USAGE.md).
