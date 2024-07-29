import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ChapaService } from './chapa.service';
import { InitializeOptions, VerifyOptions } from './interfaces';

@Controller('chapa-client')
export class ChapaClientController {
  constructor(private readonly chapaService: ChapaService) {}

  @Post('initialize')
  async initialize(@Body() initializeOptions: InitializeOptions) {
    const tx_ref = await this.chapaService.generateTransactionReference();
    return this.chapaService.initialize({
      ...initializeOptions,
      tx_ref,
    });
  }

  @Get('verify/:tx_ref')
  verify(@Param() verifyOptions: VerifyOptions) {
    return this.chapaService.verify(verifyOptions);
  }
}
