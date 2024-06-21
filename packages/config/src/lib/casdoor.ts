import * as Joi from 'joi';

export interface SdkConfigType {
  serverUrl: string;
  clientId: string;
  organizationName: string;
  appName: string;
  redirectPath: string;
}

function validateConfig(config: Partial<SdkConfigType>): SdkConfigType {
  const schema = Joi.object({
    serverUrl: Joi.string().uri().required(),
    clientId: Joi.string().required(),
    organizationName: Joi.string().required(),
    appName: Joi.string().required(),
    redirectPath: Joi.string().required(),
  });

  const { error, value } = schema.validate(config, { abortEarly: false });

  if (error) {
    throw new Error(`Config validation error: ${error.details.map(x => x.message).join(', ')}`);
  }

  return value as SdkConfigType;
}

export const SdkConfig: SdkConfigType = validateConfig({
  serverUrl: process.env.CASDOOR_SERVER_URL,
  clientId: process.env.CASDOOR_CLIENT_ID,
  organizationName: process.env.CASDOOR_ORGANIZATION_NAME,
  appName: process.env.CASDOOR_APP_NAME,
  redirectPath: process.env.CASDOOR_REDIRECT_PATH,
});
