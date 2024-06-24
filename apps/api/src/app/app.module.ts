import { DatabaseModule } from '@adagn/database';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DonationsModule } from '@adagn/donations';
import { OrganizationsModule } from '@adagn/organizations';
import { AuthModule } from '@adagn/auth';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    DatabaseModule,
    DonationsModule,
    OrganizationsModule,
    AuthModule
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
