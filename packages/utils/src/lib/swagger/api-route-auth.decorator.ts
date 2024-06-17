import { UseGuards, applyDecorators } from '@nestjs/common';
import {
  ApiCookieAuth,
  ApiForbiddenResponse,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { ApiRoute, ApiRouteOptions } from './api-route.decorator';

//TODO: ADD GUAGRD
export const ApiRouteAuthenticated = (options: ApiRouteOptions) =>
  applyDecorators(
    ApiCookieAuth(),
    ApiForbiddenResponse({
      description: 'Forbidden access to the requested resource',
    }),
    ApiUnauthorizedResponse({
      description: 'Authorization properties are missing from the request',
    }),
    ApiRoute(options)
  );
