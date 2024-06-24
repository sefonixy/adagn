import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { SDK } from 'casdoor-nodejs-sdk';

@Injectable()
export class AuthService {

  private authCfg;
  public sdk;

  constructor(private readonly configService: ConfigService) {

    this.authCfg = {
      endpoint: this.configService.get('OAUTH2_CLIENT_PROVIDER_OIDC_ISSUER'),
      clientId: this.configService.get('OAUTH2_CLIENT_REGISTRATION_LOGIN_CLIENT_ID'),
      clientSecret: this.configService.get('OAUTH2_CLIENT_REGISTRATION_LOGIN_CLIENT_SECRET'),
      certificate: this.configService.get('OAUTH2_CLIENT_REGISTRATION_LOGIN_OIDC_CERTIFICATE'),
      orgName: this.configService.get('OAUTH2_CLIENT_REGISTRATION_LOGIN_CLIENT_ORG'),
      appName: this.configService.get('OAUTH2_CLIENT_REGISTRATION_LOGIN_CLIENT_APP'),
    }


    this.sdk = new SDK(this.authCfg);
  }

}
