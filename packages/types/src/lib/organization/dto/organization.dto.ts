import { ApiProperty } from "@nestjs/swagger";
import { Organization } from "@prisma/client";

export class OrganizationDTO implements Partial<Organization> {
  @ApiProperty()
  id?: string;

  @ApiProperty()
  name?: string;

  @ApiProperty({ required: false, nullable: true })
  description?: string | null;

  @ApiProperty()
  createdAt?: Date;

  @ApiProperty()
  updatedAt?: Date;
}
