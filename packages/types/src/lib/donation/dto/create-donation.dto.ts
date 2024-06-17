import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsNumber, IsPositive, IsString, IsUUID } from "class-validator";

export class CreateDonationDto {

  @IsNumber()
  @IsPositive()
  @IsNotEmpty()
  @ApiProperty()
  amount?: number;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  currency?: string;

  @IsUUID()
  @IsNotEmpty()
  @ApiProperty()
  organizationId?: string;
}
