import { ApiProperty } from '@nestjs/swagger';
import { Donation } from '@prisma/client'

export class DonationDTO implements Partial<Donation> {
  @ApiProperty()
  id?: string;

  @ApiProperty()
  amount?: number;

  @ApiProperty()
  currency?: string;

  @ApiProperty()
  organizationId?: string;

  @ApiProperty()
  createdAt?: Date;

  @ApiProperty()
  updatedAt?: Date;
}
