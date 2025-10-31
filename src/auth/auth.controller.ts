import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import type { SignUpInput } from './auth.schema';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('sign-up')
  async signUp(@Body() signUpData: SignUpInput) {
    const result = await this.authService.signUp(signUpData);

    return {
      message: 'User registered successfully',
      data: result,
    };
  }
}
