import type { SignUpInput } from './auth.schema';
import { BadRequestException, Injectable } from '@nestjs/common';
import { genSalt, hash } from 'bcrypt';
import { prisma } from 'src/config/prisma';

@Injectable()
export class AuthService {
  async signUp(data: SignUpInput) {
    const existing = await prisma.user.findUnique({
      where: { email: data.email },
    });
    const isUsername = await prisma.user.findUnique({
      where: {
        username: data.username,
      },
    });

    if (isUsername) throw new BadRequestException('Username Already used');

    if (existing) throw new BadRequestException('Email already used');

    const hashPassword = await hash(data.password, await genSalt(10));

    return prisma.user.create({
      data: {
        ...data,
        password: hashPassword,
      },
    });
  }
}
