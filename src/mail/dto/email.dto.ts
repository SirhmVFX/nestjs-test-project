import { IsEmail, IsNotEmpty } from 'class-validator';

export class sendVerificationEmailDto {
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsNotEmpty()
  verificationCode: string;

  @IsNotEmpty()
  verificationExpiresAt: Date;
}

export class sendWelcomeEmailDto {
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsNotEmpty()
  firstName: string;
}

export class sendPasswordResetEmailDto {
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsNotEmpty()
  resetCode: string;

  @IsNotEmpty()
  resetExpiresAt: Date;
}
