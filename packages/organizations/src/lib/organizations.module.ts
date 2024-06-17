import { Module } from '@nestjs/common';
import { OrganizationsController } from './organizations.controller';
import { DatabaseModule } from '@adagn/database';
import { OrganizationsService } from './organizations.service';

@Module({
  imports: [DatabaseModule],
  controllers: [OrganizationsController],
  providers: [OrganizationsService],
  exports: [],
})
export class OrganizationsModule {}
