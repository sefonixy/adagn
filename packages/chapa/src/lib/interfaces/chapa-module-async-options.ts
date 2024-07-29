import { ModuleMetadata, Type } from '@nestjs/common/interfaces';
import { ChapaOptions, ChapaOptionsFactory } from './chapa-options';


export interface ChapaAsyncOptions
  extends Pick<ModuleMetadata, 'imports'> {
  inject?: any[];
  useExisting?: Type<ChapaOptionsFactory>;
  useClass?: Type<ChapaOptionsFactory>;
  useFactory?: (
    ...args: any[]
  ) => Promise<ChapaOptions> | ChapaOptions;
}
