import { Injectable } from "@nestjs/common";
import { PrismaService } from "@adagn/database";

import {
  Transaction,
  TransactionStep
} from "@adagn/utils";
import { CreateDonationDto, DonationDTO, UpdateDonationDto } from "@adagn/types";


@Injectable()
export class DonationsService {

  constructor(
    private prisma: PrismaService
  ) { }

  async create(dto: CreateDonationDto): Promise<DonationDTO> {
      // create a donation and add relations to the organization

    const transaction = new Transaction();
    let donation: DonationDTO | null = null;

    transaction.addStep(
      new TransactionStep(
        async () => {
          // TODO: FIX THIS for later cause I m telling the  compiler that I know what I m doing
          donation = await this.prisma.donation.create({
            data: {
              amount: dto.amount!,
              currency: dto.currency!,
              organization: {
                connect: {
                  id: dto.organizationId
                }
              }
            }
          })
        },
        async () => {
          if (donation) {
            await this.prisma.donation.delete({
              where: {
                id: donation.id
              }
            })
          }
        }
      )
    )


    await transaction.commit();


    if (!donation) {
      throw new Error('Donation not created')
    }

    return donation
  }

  async findAll(): Promise<DonationDTO[]> {
    return this.prisma.donation.findMany()
  }

  async findOne(id: string): Promise<DonationDTO | null> {
    return this.prisma.donation.findUnique({
      where: {
        id
      }
    })
  }


  async update(id: string, dto: UpdateDonationDto): Promise<DonationDTO> {
    return this.prisma.donation.update({
      where: {
        id
      },
      data: {
        amount: dto.amount,
        currency: dto.currency
      }
    })
  }

}
