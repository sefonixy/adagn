import { Body, Controller, Get, NotFoundException, Param, ParseUUIDPipe, Patch, Post, Req } from "@nestjs/common";
import { ApiCreatedResponse, ApiOkResponse, ApiTags } from "@nestjs/swagger";
import { DonationsService } from "./donations.service";
import { CreateDonationDto, DonationDTO, UpdateDonationDto } from "@adagn/types";
import { FastifyRequest } from 'fastify';


@ApiTags('Donations')
@Controller('donations')
export class DonationsController {
  constructor(private donationsService: DonationsService) {}


  @Post()
  @ApiCreatedResponse({ type: DonationDTO })
  create(@Body() createDonationDto: CreateDonationDto, @Req() req: FastifyRequest): Promise<DonationDTO> {
    return this.donationsService.create(createDonationDto);
  }

  @Get()
  @ApiOkResponse({ type: DonationDTO, isArray: true })
  findAll(): Promise<DonationDTO[]> {
    return this.donationsService.findAll();
  }

  @Get(':id')
  @ApiOkResponse({ type: DonationDTO })
  async findOne(@Param('id', ParseUUIDPipe) id: string) {
    const donation = await this.donationsService.findOne(id);

    if (!donation) {
      throw new NotFoundException('Donation not found');
    }

    return donation;
  }

  @Patch(':id')
  @ApiOkResponse({ type: DonationDTO })
  update(@Param('id', ParseUUIDPipe) id: string, @Body() updateDonationDto: UpdateDonationDto) {
    return this.donationsService.update(id, updateDonationDto);
  }


}

