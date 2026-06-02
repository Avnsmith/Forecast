import { InfraBootstrap } from './bootstrap/InfraBootstrap';

export function bootstrap() {
  console.log('[Bootstrap] Relaying initialization to environment bootloader...');
  InfraBootstrap.init();
}
