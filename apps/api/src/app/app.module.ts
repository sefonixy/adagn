import { DatabaseModule } from '@adagn/database';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DonationsModule } from '@adagn/donations';
import { OrganizationsModule } from '@adagn/organizations';
import { AuthModule } from '@adagn/auth';
import { ChapaModule } from '@adagn/chapa';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    DatabaseModule,
    DonationsModule,
    OrganizationsModule,
    AuthModule,
    ChapaModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
