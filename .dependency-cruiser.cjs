/** Test architektury: granice modułów modularnego monolitu. */
module.exports = {
  forbidden: [
    {
      name: 'granica-modulu',
      severity: 'error',
      comment: 'Moduł może importować z innego modułu tylko jego publiczne API (index.js).',
      from: { path: '^src/modules/([^/]+)/' },
      to: {
        path: '^src/modules/[^/]+/',
        pathNot: ['^src/modules/$1/', '^src/modules/[^/]+/index\\.js$'],
      },
    },
    {
      name: 'brak-cykli',
      severity: 'error',
      comment: 'Moduły nie mogą zależeć od siebie cyklicznie.',
      from: {},
      to: { circular: true },
    },
  ],
  options: {
    doNotFollow: { path: 'node_modules' },
    exclude: { path: 'node_modules' },
  },
};
