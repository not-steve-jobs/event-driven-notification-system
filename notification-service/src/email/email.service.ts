import { Inject, Injectable } from '@nestjs/common';
import type { ConfigType } from '@nestjs/config';
import { emailConfig } from '../common/config/email.config';
import nodemailer, { Transporter } from 'nodemailer';

@Injectable()
export class EmailService {
  private readonly transporter: Transporter;

  constructor(
    @Inject(emailConfig.KEY)
    private readonly config: ConfigType<typeof emailConfig>,
  ) {
    this.transporter = nodemailer.createTransport({
      host: config.host,
      port: config.port,
    });
  }

  async send(id: string): Promise<void> {
    await this.transporter.sendMail({
      from: this.config.from,
      // @TODO: MOCK
      to: 'user@test.com',
      subject: 'File stored',
      text: `File stored with id ${id}`,
    });
  }
}
