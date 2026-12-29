// Testes de mutação (Stryker) nos módulos de lógica: verificação de idade e Clube de Fundadores.
export default {
  testRunner: "vitest",
  vitest: { configFile: "vitest.config.mts" },
  mutate: ["lib/age-gate.ts", "lib/clube.ts", "lib/clube-store.ts"],
  reporters: ["clear-text", "progress", "html"],
  htmlReporter: { fileName: "reports/mutation/index.html" },
  thresholds: { high: 85, low: 70, break: 70 },
  coverageAnalysis: "perTest",
  tempDirName: ".stryker-tmp",
};
