import { defineConfig } from 'nitro';

export const baseConfig = defineConfig({
  runtimeConfig: {
    databaseUrl: '',
  },
});

// This also doesnt work:

// import type { NitroConfig } from 'nitro/types';
// export const baseConfig: NitroConfig = {
//   runtimeConfig: {
//     databaseUrl: '',
//   },
// };
