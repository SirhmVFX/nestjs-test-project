import { BadRequestException, Injectable } from '@nestjs/common';
import {
  CheckEmailDto,
  CreateStoreDto,
  CreateUserDto,
  GetUserDto,
  LoginDto,
  RegisterDto,
  RequestPasswordResetDto,
  RequestPhoneVerificationDto,
  ResetPasswordDto,
  UpdatePasswordDto,
  VerifyEmailDto,
  VerifyPhoneDto,
} from './dto/auth.dto';

import { DatabaseService } from '../database/database.service';

@Injectable()
export class AuthService {
  constructor(private readonly databaseService: DatabaseService) {}

  async checkEmail(checkEmailDto: CheckEmailDto) {
    if (!checkEmailDto.email) {
      throw new BadRequestException('Email is required');
    }

    const userExists = await this.databaseService.user.findUnique({
      where: {
        email: checkEmailDto.email,
      },
    });

    if (userExists) {
      throw new BadRequestException('Email already exists');
    }

    const verificationToken = Math.floor(100000 + Math.random() * 900000);
    const verificationExpiresAt = new Date(Date.now() + 5 * 60 * 1000);

    const user = await this.databaseService.user.create({
      data: {
        userName: '',
        email: checkEmailDto.email,
        verificationToken,
        verificationExpiresAt,
      },
    });

    return user;
  }

  verifyEmail(verifyEmailDto: VerifyEmailDto) {
    return verifyEmailDto;
  }

  requestPhoneVerification(
    requestPhoneVerificationDto: RequestPhoneVerificationDto,
  ) {
    return requestPhoneVerificationDto;
  }

  verifyPhone(verifyPhoneDto: VerifyPhoneDto) {
    return verifyPhoneDto;
  }

  createUser(createUserDto: CreateUserDto) {
    return createUserDto;
  }

  createStore(createStoreDto: CreateStoreDto) {
    return createStoreDto;
  }

  register(registerDto: RegisterDto) {
    return registerDto;
  }

  login(loginDto: LoginDto) {
    return loginDto;
  }

  getUser(getUserDto: GetUserDto) {
    return getUserDto;
  }

  requestPasswordReset(requestPasswordResetDto: RequestPasswordResetDto) {
    return requestPasswordResetDto;
  }

  resetPassword(resetPasswordDto: ResetPasswordDto) {
    return resetPasswordDto;
  }

  updatePassword(updatePasswordDto: UpdatePasswordDto) {
    return updatePasswordDto;
  }
}
