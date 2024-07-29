import {
  Controller,
  Get,
  Post,
  Query,
  Res,
  UnauthorizedException,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { Response } from 'express';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) { }

  @Get('getUserInfo')
  async getUserInfo(@Query('token') token: string, @Res() res: Response){
    if (token && token !== '') {
      let user = this.authService.sdk.parseJwtToken(token);

      res.send(JSON.stringify(user));
    }

    return new UnauthorizedException();
  }

  @Post('callback')
  async callback(@Query('code') code: string, @Res() res: Response) {
    const response = await this.authService.sdk.getAuthToken(code);
    res.send(JSON.stringify({ token: response.access_token }));
  }
}
