// tslint:disable: no-empty-interface
export interface ChapaOptions {

  secretKey: string;
}

export interface ChapaOptionsFactory {
  createChapaOptions():
    | Promise<ChapaOptions>
    | ChapaOptions;
}
