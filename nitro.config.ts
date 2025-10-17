export default {
  compatibilityDate: '2024-11-19',
  future: {
    nativeSWR: true,
  },
  esbuild: {
    target: 'es2022',
    format: 'esm',
  },
  rollupConfig: {
    output: {
      format: 'esm',
    },
  },
  typescript: {
    tsConfig: {
      compilerOptions: {
        target: 'es2022',
        module: 'es2022',
        moduleResolution: 'bundler',
      },
    },
  },
}