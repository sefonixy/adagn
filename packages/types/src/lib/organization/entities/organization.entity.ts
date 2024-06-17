import { ApiProperty } from "@nestjs/swagger";
import { OrganizationDTO } from "../dto/organization.dto";
import { Organization } from "@prisma/client";

export class OrganizationEntity implements Organization {
  @ApiProperty()
  id: string;

  @ApiProperty()
  name: string;

  @ApiProperty({ required: false, nullable: true })
  description: string | null;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;

  constructor(organization: OrganizationDTO) {
    this.id = organization.id || '';
    this.name = organization.name || '';
    this.description = organization.description || null;
    this.createdAt = organization.createdAt || new Date();
    this.updatedAt = organization.updatedAt || new Date();
  }
}
