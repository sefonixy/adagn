import { BadRequestException, HttpException, Inject, Injectable } from "@nestjs/common";
import { ChapaOptions, GenerateTransactionReferenceOptions, GetBanksResponse, InitializeOptions, InitializeResponse, VerifyOptions, VerifyResponse } from "./interfaces";
import { CHAPA_OPTIONS } from "./constants";
import { HttpService } from '@nestjs/axios';
import { ChapaUrls } from "./enums";
import { customAlphabet } from 'nanoid/async';
import { validateInitializeOptions } from "./validations/initialize";
import { validateVerifyOptions } from "./validations/verify";
import { alphanumeric } from 'nanoid-dictionary';




interface IChapaService {
  initialize(initializeOptions: InitializeOptions): Promise<InitializeResponse>;
  mobileInitialize(
    initializeOptions: InitializeOptions,
  ): Promise<InitializeResponse>;
  verify(verifyOptions: VerifyOptions): Promise<VerifyResponse>;
  generateTransactionReference(
    generateTransactionReferenceOptions?: GenerateTransactionReferenceOptions,
  ): Promise<string>;
  getBanks(): Promise<GetBanksResponse>;
}

@Injectable()
export class ChapaService implements IChapaService {
  constructor(
    @Inject(CHAPA_OPTIONS) private chapaOptions: ChapaOptions,
    private readonly httpService: HttpService,
  ) {}


  async initialize(
    initializeOptions: InitializeOptions,
  ): Promise<InitializeResponse> {
    try {
      await validateInitializeOptions(initializeOptions);

      const response = await this.httpService.axiosRef.post<InitializeResponse>(
        ChapaUrls.INITIALIZE,
        initializeOptions,
        {
          headers: {
            Authorization: `Bearer ${this.chapaOptions.secretKey}`,
          },
        },
      );
      return response.data;
    } catch (error) {
      const typedError = error as { response?: any; name?: string; errors?: any[] };
      if (typedError.response) {
        throw new HttpException(
          typedError.response.data.message,
          typedError.response.status,
        );
      } else if (typedError.name === 'ValidationError' && typedError.errors && typedError.errors.length > 0) {
        throw new BadRequestException(typedError.errors[0]);
      } else {
        throw error;
      }
    }
  }

  async mobileInitialize(
    initializeOptions: InitializeOptions,
  ): Promise<InitializeResponse> {
    try {
      await validateInitializeOptions(initializeOptions);

      const response = await this.httpService.axiosRef.post<InitializeResponse>(
        ChapaUrls.MOBILE_INITIALIZE,
        initializeOptions,
        {
          headers: {
            Authorization: `Bearer ${this.chapaOptions.secretKey}`,
          },
        },
      );
      return response.data;
    } catch (error) {
      const typedError = error as { response?: any; name?: string; errors?: any[] };
      if (typedError.response) {
        throw new HttpException(
          typedError.response.data.message,
          typedError.response.status,
        );
      } else if (typedError.name === 'ValidationError' && typedError.errors && typedError.errors.length > 0) {
        throw new BadRequestException(typedError.errors[0]);
      } else {
        throw error;
      }
    }
  }

  async verify(verifyOptions: VerifyOptions): Promise<VerifyResponse> {
    try {
      await validateVerifyOptions(verifyOptions);
      const response = await this.httpService.axiosRef.get<VerifyResponse>(
        `${ChapaUrls.VERIFY}/${verifyOptions.tx_ref}`,
        {
          headers: {
            Authorization: `Bearer ${this.chapaOptions.secretKey}`,
          },
        },
      );
      return response.data;
    } catch (error) {
      const typedError = error as { response?: any; name?: string; errors?: any[] };
      if (typedError.response) {
        throw new HttpException(
          typedError.response.data.message,
          typedError.response.status,
        );
      } else if (typedError.name === 'ValidationError' && typedError.errors && typedError.errors.length > 0) {
        throw new BadRequestException(typedError.errors[0]);
      } else {
        throw error;
      }
    }
  }

  async generateTransactionReference(
    generateTransactionReferenceOptions?: GenerateTransactionReferenceOptions,
  ): Promise<string> {
    const prefix =
      generateTransactionReferenceOptions &&
      generateTransactionReferenceOptions.prefix
        ? generateTransactionReferenceOptions.prefix
        : 'TX';
    const size =
      generateTransactionReferenceOptions &&
      generateTransactionReferenceOptions.size
        ? generateTransactionReferenceOptions.size
        : 15;
    const nanoid = customAlphabet(alphanumeric, size);
    const reference = await nanoid();
    return `${prefix}-${reference.toUpperCase()}`;
  }

  async getBanks(): Promise<GetBanksResponse> {
    try {
      const banks = await this.httpService.axiosRef.get<GetBanksResponse>(
        ChapaUrls.BANKS,
        {
          headers: {
            Authorization: `Bearer ${this.chapaOptions.secretKey}`,
          },
        },
      );
      return banks.data;
    } catch (error) {
      const typedError = error as { response?: any; name?: string; errors?: any[] };
      if (typedError.response) {
        throw new HttpException(
          typedError.response.data.message,
          typedError.response.status,
        );
      } else if (typedError.name === 'ValidationError' && typedError.errors && typedError.errors.length > 0) {
        throw new BadRequestException(typedError.errors[0]);
      } else {
        throw error;
      }
    }
  }


}


