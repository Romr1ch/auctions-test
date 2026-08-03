# AI Usage

На разработку потребовалось ~12 часов.

Документ описывает, как использовался AI при выполнении тестового задания. **AI выступал ассистентом по генерации и ускорению рутины; продуктовые, архитектурные и инженерные решения — за кандидатом.**

## Роль кандидата (ключевое)

- **Постановка задачи и декомпозиция**: разбивка ТЗ на этапы (список → detail → ставка → история → тесты → docs), приоритизация и контроль scope
- **Дизайн через нейросеть**: исходный visual direction и макет интерфейса созданы кандидатом с помощью нейросети; дальше — ручная адаптация под HeroUI, реальные данные и edge cases
- **Стиль и качество кода**: финальная типографика, отступы, акценты, состояния UI, именование, структура файлов, рефакторинг — ответственность кандидата
- **Code review AI-результата**: замечания по дублированию виджетов, расположению toast-store, выносу `isStepValid`, унификации query-states — инициированы и доведены до merge кандидатом
- **Приёмка результата**: ручная проверка сценариев, воспроизведение багов (пагинация, full reload, пустая страница после HMR), решение «мержить / переделать»

## Что решал кандидат сам

### Продукт и UX

- Выбор **HeroUI v3 + Tailwind** как UI-стека под тёмную «аукционную» эстетику
- **CTA-логика** на карточках и detail: «Сделать ставку» / «Изменить» / «Смотреть ставки» / disabled по `can_set_bet` и статусу пользователя
- **Empty / error / hidden states** для списка, detail, ставок, истории — тексты, иерархия, не оставлять «дыр» в UI
- **Адаптив**: карточки, фильтры, таблица ставок — desktop/mobile без отдельного макета

### Архитектура

- **FSD-слои**: entities (Auction, Bet), features (FilterList, SetBet), widgets, pages — границы и public API слоёв
- **TanStack Query keys** + invalidation-граф после mutation (list / detail / bets)
- **URL search params** для фильтров (Zod + fallback) вместо localStorage
- **Zustand только для toast** — server state не дублируется в клиентском store
- **MSW in-memory store** (`Map`) — мутации реально меняют list/detail/bets для демо

### Инженерные решения

- **`RouterButton` через `createLink(Button)`** — исправление SPA-навигации (без `<a><button>` и full page reload)
- **`AuctionDetailPageShell`** — устранение дублирования detail/bet/bets виджетов
- **`getAuctionQueryViewState` / `getBetQueryViewState`** — единая модель loading/error/empty
- **QueryClient на `window` в dev** — стабильность кэша при HMR
- **Abort/retry для list/detail query** — fix пагинации и «пустой» страницы после переключения вкладок
- **Синхронизация Zod-схемы ставки с MSW-validator** — одинаковые правила на клиенте и в моках
- **Вынос `isStepValid` и toast в `shared/lib`** — переиспользование без нарушения FSD

### Контроль качества

- Прогон **`npm run build`**, **`npm run test`**, ручные сценарии из README
- Проверка **OpenAPI-контракта**: enum, nullable, 404/422
- Осмысленный **seed моков** под демонстрацию edge cases (`hide_bets_history`, empty bets, rejected bet)

## Что делалось с AI (черновики и ускорение)

AI использовался для первичной генерации кода и документации по запросу кандидата. Без ревью и правок кандидата в репозиторий это не попадало.

- Bootstrap: Vite, провайдеры, роутер, базовая FSD-структура
- MSW handlers, seed, `applyBet`, server-side validation
- Компоненты списка, detail-секций, формы ставки, истории ставок
- Toast, interceptors, route loaders
- Vitest-тесты на чистую логику
- Черновики README и AI_USAGE.md

## Что было отклонено из AI-предложений

- **localStorage для фильтров** — выбран URL sync (требование ТЗ)
- **MobX для server state** — достаточно TanStack Query
- **`<Link><Button>`** — invalid HTML, ломал клиентскую навигацию
- **`shared/model` для toast** — перенесено в `shared/lib`
- **Дублирование error/loading UI** в каждом виджете — вынесено в shell и shared query-states
- **Избыточные абстракции** — оставлен минимальный scope, без лишних прослоек

## Что проверялось особенно внимательно

- Контракт OpenAPI и соответствие UI полям DTO
- Валидация ставки: min / max / step / available для Up и Down
- Invalidation и консистентность MSW-store после POST bets
- Пагинация: abort, 404, placeholderData при смене только page
- DTO-ограничения: `can_set_bet`, `hide_bets_history`, скрытие адресов и цены
- Dev-стабильность: HMR, bfcache, MSW worker
- Визуальная целостность на «грязных» данных, а не только на идеальном нейросетевом макете

## Что улучшил бы за ещё один день

- E2e: список → detail → ставка → история
- Тесты MSW store
- Storybook / visual regression
- Code-splitting по маршрутам
- A11y-audit
- Формализация design tokens
