// Runs on the Administration's test harness via `composer unit:admin`, which needs Shopware 6.7.17 or later.
import { shopwareAdminJestConfig } from './.shopware/jest.mjs';

export default shopwareAdminJestConfig({
    coverageProvider: 'v8',
    coverageReporters: [
        'text',
        'cobertura',
    ],
    collectCoverageFrom: [
        '<rootDir>/src/**/*.(j|t)s',
    ],
});
