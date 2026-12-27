import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('http://localhost:5174/');
  await page.getByRole('link', { name: 'Explore Projects' }).click();
  await page.locator('.project-card.project-card--violet > .project-preview').click();
  await page.getByRole('button', { name: 'Show next technical choices' }).click();
  await page.getByRole('button', { name: 'Show next technical choices' }).click();
  await page.getByRole('button', { name: 'Show next technical choices' }).click();
  await page.getByRole('button', { name: 'Show next technical choices' }).click();
  await page.getByRole('button', { name: 'Show next technical choices' }).click();
  await page.getByRole('button', { name: 'Flow Trade Flow Sequence of' }).nth(1).click();
  await page.getByRole('button', { name: 'Close overlay' }).click();
  await page.getByRole('button', { name: 'State State Machine State' }).first().click();
  await page.getByRole('button', { name: 'Close overlay' }).click();
  await page.getByRole('link', { name: 'Java', exact: true }).click();
  await page.getByLabel('Technology filters').getByRole('button', { name: 'Java', exact: true }).click();
  await page.locator('.project-preview').first().click();
});