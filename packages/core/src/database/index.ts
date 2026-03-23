import { Database } from '@nozbe/watermelondb';
import { schema } from './schema';
import { Pet } from './models/Pet';

// Экспортируем схему и модели, чтобы Web/RN могли создать адаптер
export { schema, Pet };

// Фабрика для создания инстанса БД
export const createDatabase = (adapter: any) => {
  return new Database({
    adapter,
    modelClasses: [Pet],
  });
};