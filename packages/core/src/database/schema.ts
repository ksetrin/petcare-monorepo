import { appSchema, tableSchema } from '@nozbe/watermelondb';

export const schema = appSchema({
  version: 1,
  tables: [
    tableSchema({
      name: 'pets',
      columns: [
        { name: 'name', type: 'string' },
        { name: 'species', type: 'string' },
        { name: 'breed', type: 'string', isOptional: true },
        { name: 'gender', type: 'string' },
        { name: 'is_neutered', type: 'boolean' },
        { name: 'weight', type: 'number', isOptional: true },
        { name: 'color', type: 'string', isOptional: true },
        { name: 'microchip_number', type: 'string', isOptional: true },
        { name: 'allergies', type: 'string', isOptional: true },
        { name: 'owner_id', type: 'string', isIndexed: true },
        { name: 'birth_date', type: 'number', isOptional: true },
        { name: 'created_at', type: 'number' },
        { name: 'updated_at', type: 'number' },
      ],
    }),
    tableSchema({
      name: 'medical_records',
      columns: [
        { name: 'pet_id', type: 'string', isIndexed: true },
        { name: 'diagnosis', type: 'string' },
        { name: 'date', type: 'number' },
      ],
    }),
  ],
});