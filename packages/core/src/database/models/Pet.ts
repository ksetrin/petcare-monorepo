import { Model } from '@nozbe/watermelondb';
import { field, text, date, readonly, nochange } from '@nozbe/watermelondb/decorators';

export class Pet extends Model {
  static table = 'pets';

  @text('name') name!: string;
  @text('species') species!: string; // Вид (собака, кошка, экзотика)
  @text('breed') breed?: string;
  @text('gender') gender!: string;
  @field('is_neutered') isNeutered!: boolean; // Кастрирован/Стерилизована
  @field('weight') weight?: number; // Вес в кг
  @text('color') color?: string;
  @text('microchip_number') microchipNumber?: string;
  @text('allergies') allergies?: string; // Противопоказания
  
  // ID хозяина не должно меняться после создания карточки питомца
  @nochange @field('owner_id') ownerId!: string;
  
  @date('birth_date') birthDate?: Date;

  // WatermelonDB автоматически управляет этими полями
  @readonly @date('created_at') createdAt!: Date;
  @readonly @date('updated_at') updatedAt!: Date;

  // В будущем здесь можно добавить связи (relations),
  // например: @children('medical_records') medicalRecords;
}