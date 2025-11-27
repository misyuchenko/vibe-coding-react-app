# Структура проекта E-Commerce Shop

## Основные директории

### `/src/app` - Слой приложения
- `Layout.tsx` - Основной layout приложения
- Конфигурация роутинга и провайдеры

### `/src/pages` - Слой страниц
Каждая страница в отдельной папке с index-файлом для экспорта:
- `home/` - Главная страница
- `products/` - Каталог товаров
- `product-detail/` - Детальная страница товара
- `product-create/` - Создание нового товара
- `product-edit/` - Редактирование товара
- `cart/` - Корзина покупок

### `/src/widgets` - Слой виджетов
Переиспользуемые композитные блоки:
- `header/` - Шапка сайта с навигацией
- `footer/` - Подвал сайта

### `/src/features` - Слой фичей
Бизнес-функциональность:
- `cart/` - Логика работы с корзиной
- `product-filters/` - Фильтрация товаров

### `/src/entities` - Слой сущностей
Бизнес-модели:
- `product/` - Модель товара
- `cart/` - Модель корзины

### `/src/shared` - Слой переиспользуемого кода

#### `/shared/types` - TypeScript типы
- `product.ts` - Типы товаров
- `cart.ts` - Типы корзины
- `user.ts` - Типы пользователя
- `common.ts` - Общие типы
- `index.ts` - Barrel export всех типов

#### `/shared/lib/hooks` - Кастомные хуки
- `useLocalStorage.ts` - Работа с localStorage
- `useDebounce.ts` - Дебаунсинг значений
- `useToggle.ts` - Переключение boolean
- `useMediaQuery.ts` - Медиа-запросы
- `useFetch.ts` - Запросы к API
- `useClickOutside.ts` - Клики вне элемента
- `usePagination.ts` - Пагинация
- `index.ts` - Barrel export всех хуков

#### `/shared/styles` - Стили
- `variables.css` - CSS переменные (цвета, отступы, шрифты)
- `reset.css` - CSS reset
- `global.css` - Глобальные стили и utility классы

#### `/shared/constants` - Константы
- `config.js` - Конфигурация приложения

## Именование файлов

### Компоненты
- TypeScript компоненты: `ComponentName.tsx`
- CSS модули: `ComponentName.module.css`
- Индекс файлы: `index.ts` или `index.tsx`

### Стили (БЭМ методология)
```css
/* Блок */
.componentName { }

/* Элемент */
.componentName__element { }

/* Модификатор */
.componentName--modifier { }
```

## Path Aliases

```typescript
@app/*        ->  src/app/*
@pages/*      ->  src/pages/*
@widgets/*    ->  src/widgets/*
@features/*   ->  src/features/*
@entities/*   ->  src/entities/*
@shared/*     ->  src/shared/*
```

## Правила FSD

1. **Снизу вверх**: нижние слои не знают о верхних
2. **Изоляция**: слои изолированы друг от друга
3. **Public API**: каждый модуль экспортирует через index

### Порядок импорта (сверху вниз):
```typescript
// 1. Внешние библиотеки
import { useState } from 'react';
import { Link } from 'react-router-dom';

// 2. Слои FSD (сверху вниз)
import { Layout } from '@app/Layout';
import { HomePage } from '@pages/home';
import { Header } from '@widgets/header';
import { AddToCart } from '@features/cart';
import { Product } from '@entities/product';

// 3. Shared
import { useDebounce } from '@shared/lib/hooks';
import type { Product } from '@shared/types';

// 4. Стили (в конце)
import styles from './Component.module.css';
```

## Чек-лист создания нового компонента

- [ ] Создать папку компонента
- [ ] Создать `ComponentName.tsx`
- [ ] Создать `ComponentName.module.css`
- [ ] Создать `index.ts` с экспортом
- [ ] Типизировать пропсы (если есть)
- [ ] Использовать CSS модули
- [ ] Следовать БЭМ в именах классов
- [ ] Добавить в barrel export родительской папки

## Лучшие практики

### TypeScript
```typescript
// ✅ Правильно - явная типизация
interface Props {
  title: string;
  count: number;
}

export const Component = ({ title, count }: Props) => {
  // ...
};

// ❌ Неправильно - без типов
export const Component = ({ title, count }) => {
  // ...
};
```

### CSS Modules
```typescript
// ✅ Правильно
import styles from './Component.module.css';
<div className={styles.container} />

// ❌ Неправильно - глобальные классы
<div className="container" />
```

### Импорты
```typescript
// ✅ Правильно - через barrel export
import { useDebounce } from '@shared/lib/hooks';

// ❌ Неправильно - прямой импорт
import { useDebounce } from '@shared/lib/hooks/useDebounce';
```
