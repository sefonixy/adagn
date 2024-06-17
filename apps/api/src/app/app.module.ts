import { DatabaseModule } from '@adagn/database';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DonationsModule } from '@adagn/donations';
import { OrganizationsModule } from '@adagn/organizations';

@Module({
  imports: [
    ConfigModule.forRoot(),
    DatabaseModule,
    DonationsModule,
    OrganizationsModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
