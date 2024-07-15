import { CHAPA_OPTIONS } from "./constants";
import { ChapaOptions } from "./interfaces";

export function createChapaProviders(
  options: ChapaOptions,
) {
  return [
    {
      provide: CHAPA_OPTIONS,
      useValue: options,
    },
  ];
}
