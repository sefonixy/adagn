import { ApiProperty } from "@nestjs/swagger";
import { Donation } from "@prisma/client";
import { DonationDTO } from "../dto/donation.dto";

export class DonationEntity implements Donation {

  @ApiProperty()
  id: string;

  @ApiProperty()
  amount: number;

  @ApiProperty()
  currency: string;

  @ApiProperty()
  organizationId: string;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;

  constructor(donation: DonationDTO) {
    this.id = donation.id || '';
    this.amount = donation.amount || 0;
    this.currency = donation.currency || '';
    this.organizationId = donation.organizationId || '';
    this.createdAt = donation.createdAt || new Date();
    this.updatedAt = donation.updatedAt || new Date();
  }
}
