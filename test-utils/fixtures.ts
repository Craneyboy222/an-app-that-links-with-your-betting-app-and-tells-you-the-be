import { test as base } from '@playwright/test';
import { testUser, testBet, testRecommendation } from './tests';

export const test = base.extend({
  user: async ({}, use) => {
    await use(testUser);
  },
  bet: async ({}, use) => {
    await use(testBet);
  },
  recommendation: async ({}, use) => {
    await use(testRecommendation);
  },
});