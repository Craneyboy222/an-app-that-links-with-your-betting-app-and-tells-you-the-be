import { expect, test } from '@playwright/test';

// Global test setup

expect.extend({
  async toBeAccessible(received) {
    const results = await received.accessibility.snapshot();
    if (results.violations.length > 0) {
      return {
        message: () => `Accessibility violations found: ${results.violations.map(v => v.description).join(', ')}`,
        pass: false,
      };
    }
    return {
      message: () => 'No accessibility violations found',
      pass: true,
    };
  }
});