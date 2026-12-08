import * as migration_20261129_012822_initial from './20261129_012822_initial';
import * as migration_20261208_105813_home_hero_proof from './20261208_105813_home_hero_proof';
import * as migration_20261208_121008_service_templates from './20261208_121008_service_templates';

export const migrations = [
  {
    up: migration_20261129_012822_initial.up,
    down: migration_20261129_012822_initial.down,
    name: '20261129_012822_initial',
  },
  {
    up: migration_20261208_105813_home_hero_proof.up,
    down: migration_20261208_105813_home_hero_proof.down,
    name: '20261208_105813_home_hero_proof',
  },
  {
    up: migration_20261208_121008_service_templates.up,
    down: migration_20261208_121008_service_templates.down,
    name: '20261208_121008_service_templates'
  },
];
