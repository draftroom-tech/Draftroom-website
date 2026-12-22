import next from 'eslint-config-next/core-web-vitals';
import typescript from 'eslint-config-next/typescript';

const config = [
  ...next,
  ...typescript,
  { ignores: ['.next/**', 'dist/**', 'next-env.d.ts'] },
  // Images are pre-sized by scripts/posters.mjs, so the Vercel image optimiser is not needed.
  { rules: { '@next/next/no-img-element': 'off' } },
];

export default config;
