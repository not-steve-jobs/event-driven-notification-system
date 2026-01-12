import { registerAs } from '@nestjs/config';

export const emailConfig = registerAs('email', () => ({
  from: process.env.EMAIL_FROM!,
  host: process.env.SMTP_HOST!,
  port: Number(process.env.SMTP_PORT),
}));
