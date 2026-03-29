import { IsString, Length, Matches } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';

export class LoginDto {
  @ApiProperty({ example: '+79990000000', description: 'Phone number in international format' })
  @IsString()
  @Transform(({ value }) => typeof value === 'string' ? value.trim().replace(/\s+/g, '') : value)
  @Matches(/^\+?[1-9]\d{1,14}$/, { message: 'Invalid phone number format' })
  phone: string;

  @ApiProperty({ example: '1234', description: '4-digit SMS code' })
  @IsString()
  @Transform(({ value }) => typeof value === 'string' ? value.trim() : value)
  @Length(4, 4)
  code: string;
}
