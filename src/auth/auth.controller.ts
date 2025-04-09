import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  ValidationPipe,
} from '@nestjs/common';
import { AuthService } from './auth.service';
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

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  // POST /check-email
  @Post('check-email')
  checkEmail(@Body(ValidationPipe) checkEmailDto: CheckEmailDto) {
    return this.authService.checkEmail(checkEmailDto);
  }

  // POST /verify-email
  @Post('verify-email')
  verifyEmail(@Body(ValidationPipe) verifyEmailDto: VerifyEmailDto) {
    return this.authService.verifyEmail(verifyEmailDto);
  }

  // POST /request-phone-verification
  @Post('request-phone-verification')
  requestPhoneVerification(
    @Body(ValidationPipe)
    requestPhoneVerificationDto: RequestPhoneVerificationDto,
  ) {
    return this.authService.requestPhoneVerification(
      requestPhoneVerificationDto,
    );
  }

  // POST /verify-phone
  @Post('verify-phone')
  verifyPhone(@Body(ValidationPipe) verifyPhoneDto: VerifyPhoneDto) {
    return this.authService.verifyPhone(verifyPhoneDto);
  }

  // POST /create-user
  @Post('create-user')
  createUser(@Body(ValidationPipe) createUserDto: CreateUserDto) {
    return this.authService.createUser(createUserDto);
  }

  // POST /create-store
  @Post('create-store')
  createStore(
    @Body(ValidationPipe)
    createStoreDto: CreateStoreDto,
  ) {
    return this.authService.createStore(createStoreDto);
  }

  // POST /register
  @Post('register')
  register(
    @Body(ValidationPipe)
    registerDto: RegisterDto,
  ) {
    return this.authService.register(registerDto);
  }

  // POST /login
  @Post('login')
  login(
    @Body(ValidationPipe)
    loginDto: LoginDto,
  ) {
    return this.authService.login(loginDto);
  }

  // GET /user/:userId
  @Get('user/:userId')
  getUser(@Param('userId') getUserDto: GetUserDto) {
    return this.authService.getUser(getUserDto);
  }

  // POST /request-password-reset
  @Post('request-password-reset')
  requestPasswordReset(
    @Body(ValidationPipe) requestPasswordResetDto: RequestPasswordResetDto,
  ) {
    return this.authService.requestPasswordReset(requestPasswordResetDto);
  }

  // POST /reset-password
  @Post('reset-password')
  resetPassword(
    @Body(ValidationPipe)
    resetPasswordDto: ResetPasswordDto,
  ) {
    return this.authService.resetPassword(resetPasswordDto);
  }

  // POST /update-password (while user is logged in)
  @Post('update-password')
  updatePassword(
    @Body(ValidationPipe)
    updatePasswordDto: UpdatePasswordDto,
  ) {
    return this.authService.updatePassword(updatePasswordDto);
  }
}
