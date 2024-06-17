import { Module } from '@nestjs/common';
import { DonationsController } from './donations.controller';
import { DonationsService } from './donations.service';
import { DatabaseModule } from '@adagn/database';

@Module({
  imports: [DatabaseModule],
  controllers: [DonationsController],
  providers: [DonationsService],
  exports: [],
})
export class DonationsModule {}
