import { Injectable, UnauthorizedException } from '@nestjs/common';
import { LoginDto } from './dto/login.dto';

export interface UserResponse {
  id: string;
  name: string;
  phone: string;
  accessToken: string;
}

@Injectable()
export class AuthService {
  async login(loginDto: LoginDto): Promise<UserResponse> {
    const { phone, code } = loginDto;

    // Hardcode for 1 number and 4-digit code as requested
    // Let's strip spaces/brackets from the phone just in case, though validation already enforces format.
    const normalizedPhone = phone.replace(/[\s()-]/g, '');
    
    // In Russia, sometimes numbers are submitted with +7, 7, or 8. Let's support formatting robustly later or assume clean now.
    // The user explicitly stated hardcoded values: +79990000000 and 1234
    if (
      (normalizedPhone === '+79990000000' || normalizedPhone === '+7 (999) 000-00-00'.replace(/[\s()-]/g, '')) &&
      code === '1234'
    ) {
      return {
        id: '1',
        name: 'Пётр',
        phone: normalizedPhone,
        accessToken: 'mock-jwt-token-for-petcare-12345',
      };
    }

    throw new UnauthorizedException('Неверный номер телефона или код подтверждения');
  }
}
