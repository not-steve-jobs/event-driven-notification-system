import { registerAs } from '@nestjs/config';

export const rabbitmqConfig = registerAs('rabbitmq', () => ({
  url: process.env.RABBITMQ_URL!,
  exchange: process.env.RABBITMQ_EXCHANGE!,
  queue: process.env.RABBITMQ_QUEUE!,
}));
