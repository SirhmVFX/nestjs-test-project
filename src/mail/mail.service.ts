import { Injectable, InternalServerErrorException } from '@nestjs/common';
import * as nodemailer from 'nodemailer';
import { ConfigService } from '@nestjs/config';
import {
  sendPasswordResetEmailDto,
  sendVerificationEmailDto,
  sendWelcomeEmailDto,
} from './dto/email.dto';
import { VERIFICATION_EMAIL_TEMPLATE } from './templates/verification.template';
import { WELCOME_EMAIL_TEMPLATE } from './templates/welcome.template';
import { PASSWORD_RESET_REQUEST_TEMPLATE } from './templates/password-reset.template';

@Injectable()
export class MailService {
  constructor(private readonly configService: ConfigService) {}
  emailTransport() {
    const transport = nodemailer.createTransport({
      host: this.configService.get<string>('MAILTRAP_HOST'),
      port: this.configService.get<number>('MAILTRAP_PORT'),
      auth: {
        user: this.configService.get<string>('MAILTRAP_USER'),
        pass: this.configService.get<string>('MAILTRAP_TOKEN'),
      },
    });

    return transport;
  }

  sendVerificationEmail(sendVerificationEmailDto: sendVerificationEmailDto) {
    const { email, verificationCode, verificationExpiresAt } =
      sendVerificationEmailDto;

    const formattedDate = verificationExpiresAt.toLocaleString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

    const html = VERIFICATION_EMAIL_TEMPLATE.replace(
      '{verificationCode}',
      verificationCode,
    ).replace('{verificationExpiresAt}', formattedDate);

    const mailOptions = {
      from: {
        name: 'Vancore',
        address: 'hello@demomailtrap.co',
      },
      to: email,
      subject: 'Verify your email',
      html,
    };

    try {
      return this.emailTransport().sendMail(mailOptions);
    } catch (error) {
      throw new InternalServerErrorException(
        `Failed to send verification email ${error}`,
      );
    }
  }

  sendWelcomeEmail(sendWelcomeEmailDto: sendWelcomeEmailDto) {
    const { email, firstName } = sendWelcomeEmailDto;

    const html = WELCOME_EMAIL_TEMPLATE.replace(
      '{firstName}',
      firstName,
    ).replace('{email}', email);

    const mailOptions = {
      from: {
        name: 'Vancore',
        address: 'hello@demomailtrap.co',
      },
      to: email,
      subject: 'Welcome to Vancore',
      html,
    };

    try {
      return this.emailTransport().sendMail(mailOptions);
    } catch (error) {
      throw new InternalServerErrorException(
        `Failed to send welcome email ${error}`,
      );
    }
  }

  sendPasswordResetEmail(sendPasswordResetEmailDto: sendPasswordResetEmailDto) {
    const { email, resetCode, resetExpiresAt } = sendPasswordResetEmailDto;

    const formattedDate = resetExpiresAt.toLocaleString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

    const html = PASSWORD_RESET_REQUEST_TEMPLATE.replace(
      '{passwordResetCode}',
      resetCode,
    ).replace('{passwordResetExpiresAt}', formattedDate);

    const mailOptions = {
      from: {
        name: 'Vancore',
        address: 'hello@demomailtrap.co',
      },
      to: email,
      subject: 'Reset your password',
      html,
    };

    try {
      return this.emailTransport().sendMail(mailOptions);
    } catch (error) {
      throw new InternalServerErrorException(
        `Failed to send password reset email ${error}`,
      );
    }
  }
}
