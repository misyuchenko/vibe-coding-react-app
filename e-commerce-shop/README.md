# E-Commerce Shop

Современное веб-приложение интернет-магазина, построенное на React, TypeScript и Vite с использованием архитектуры Feature-Sliced Design (FSD).

## Технологии

- **React 18** - UI библиотека
- **TypeScript** - типизированный JavaScript
- **Vite** - быстрый сборщик и dev-сервер
- **React Router DOM** - маршрутизация
- **CSS Modules** - модульные стили
- **FSD** - Feature-Sliced Design архитектура

## Структура проекта

Проект организован по методологии Feature-Sliced Design:

```
src/
├── app/                    # Инициализация приложения
│   ├── Layout.tsx          # Основной layout
│   └── Layout.module.css
├── pages/                  # Страницы приложения
│   ├── home/              # Главная страница
│   ├── products/          # Список товаров
│   ├── product-detail/    # Детали товара
│   ├── product-create/    # Создание товара
│   ├── product-edit/      # Редактирование товара
│   └── cart/              # Корзина
├── widgets/               # Сложные композитные блоки
│   ├── header/           # Шапка сайта
│   └── footer/           # Подвал сайта
├── features/             # Бизнес-функции
│   ├── cart/            # Функции корзины
│   └── product-filters/ # Фильтры товаров
├── entities/            # Бизнес-сущности
│   ├── product/        # Сущность товара
│   └── cart/           # Сущность корзины
└── shared/             # Переиспользуемые ресурсы
    ├── ui/            # UI компоненты
    ├── lib/           # Вспомогательные функции и хуки
    ├── types/         # TypeScript типы
    ├── config/        # Конфигурация
    ├── constants/     # Константы
    └── styles/        # Глобальные стили и CSS переменные
```

## Основные возможности

- ✅ TypeScript для безопасности типов
- ✅ Feature-Sliced Design архитектура
- ✅ CSS Modules + БЭМ методология
- ✅ Кастомные React хуки
- ✅ Управление товарами (CRUD операции)
- ✅ Система роутинга
- ✅ Адаптивный дизайн
- ✅ Темная тема (поддержка)
- ✅ Глобальные CSS переменные

## Кастомные хуки

### useLocalStorage
Хранение данных в localStorage с автоматической синхронизацией:
```typescript
const [cart, setCart, removeCart] = useLocalStorage('cart', []);
```

### useDebounce
Отложенное выполнение для оптимизации поиска:
```typescript
const debouncedSearch = useDebounce(searchTerm, 500);
```

### useToggle
Управление boolean состоянием:
```typescript
const [isOpen, toggle, open, close] = useToggle(false);
```

### useMediaQuery
Адаптивный дизайн с медиа-запросами:
```typescript
const isMobile = useIsMobile();
const isDesktop = useIsDesktop();
```

### useFetch
Простой data fetching:
```typescript
const { data, isLoading, error, refetch } = useFetch('/api/products');
```

### useClickOutside
Обработка кликов вне элемента:
```typescript
useClickOutside(ref, () => setIsOpen(false));
```

### usePagination
Пагинация списков:
```typescript
const {
  currentPage,
  totalPages,
  nextPage,
  prevPage,
  goToPage
} = usePagination({ totalItems: 100, itemsPerPage: 10 });
```

## TypeScript типы

### Product
```typescript
interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  images: string[];
  category: string;
  rating: number;
  reviewsCount: number;
  inStock: boolean;
  stock: number;
  tags?: string[];
  createdAt: string;
  updatedAt: string;
}
```

### Cart
```typescript
interface CartItem {
  product: Product;
  quantity: number;
}

interface Cart {
  items: CartItem[];
  total: number;
  itemsCount: number;
}
```

### Асинхронное состояние
```typescript
interface AsyncState<T> {
  data: T | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}
```

## CSS переменные

Проект использует систему CSS переменных для легкой кастомизации:

### Цвета
- `--color-primary` - основной цвет
- `--color-secondary` - вторичный цвет
- `--color-success`, `--color-error`, `--color-warning` - семантические цвета

### Типографика
- `--font-size-xs` до `--font-size-5xl`
- `--font-weight-light` до `--font-weight-extrabold`

### Отступы
- `--spacing-xs` (4px) до `--spacing-4xl` (96px)

### Радиусы
- `--radius-sm` до `--radius-full`

### Тени
- `--shadow-sm` до `--shadow-2xl`

## Установка и запуск

```bash
# Установка зависимостей
npm install

# Запуск dev-сервера
npm run dev

# Сборка для продакшена
npm run build

# Просмотр production сборки
npm run preview
```

## Переменные окружения

Создайте файл `.env` на основе `.env.example`:

```env
VITE_API_BASE_URL=http://localhost:3000/api
VITE_APP_NAME=E-Commerce Shop
VITE_APP_ENV=development
VITE_ENABLE_ANALYTICS=false
VITE_ENABLE_DARK_MODE=true
```

## Path Aliases

Проект использует path aliases для удобного импорта:

```typescript
import { Header } from '@widgets/header';
import { Product } from '@shared/types';
import { useDebounce } from '@shared/lib/hooks';
import Layout from '@app/Layout';
```

## Стилизация

### CSS Modules
Каждый компонент имеет свой модульный CSS файл:
```typescript
import styles from './Component.module.css';

<div className={styles.container}>...</div>
```

### БЭМ методология
Используется БЭМ для именования классов:
```css
/* Block */
.productCard { }

/* Element */
.productCard__title { }
.productCard__price { }

/* Modifier */
.productCard--featured { }
```

### Utility классы
Глобальные utility классы доступны через `@shared/styles/global.css`:
- `.container` - контейнер с max-width
- `.btn`, `.btn-primary`, `.btn-secondary` - кнопки
- `.card` - карточка
- `.input` - поле ввода
- `.badge` - бейдж

## Лучшие практики

1. **Компоненты** - один компонент = один файл + стили
2. **Типизация** - все пропсы и состояния типизированы
3. **Хуки** - переиспользуемая логика вынесена в хуки
4. **Константы** - магические значения в `@shared/constants`
5. **FSD слои** - соблюдение правил импорта между слоями
6. **CSS Modules** - избегание глобальных стилей
7. **БЭМ** - консистентное именование классов

## Roadmap

- [ ] Интеграция с реальным API
- [ ] State management (Zustand/Redux)
- [ ] Аутентификация
- [ ] Тесты (Vitest + Testing Library)
- [ ] Storybook для UI компонентов
- [ ] i18n интернационализация
- [ ] PWA поддержка
- [ ] Оптимизация производительности

## Лицензия

MIT
