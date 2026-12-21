import { test, expect } from '@playwright/test';

test('test todo @sanity', async ({ page }) => {
  await page.goto('https://todomvc.com/examples/react/dist/');
  await page.getByTestId('text-input').click();
  await page.getByTestId('text-input').fill('go to gym');
  await page.getByTestId('text-input').press('Enter');
  await page.getByTestId('text-input').fill('go to grocery');
  await page.getByTestId('text-input').press('Enter');
  await page.getByTestId('text-input').fill('pay mobile bill');
  await page.getByTestId('text-input').press('Enter');
  await page.getByTestId('text-input').fill('watch movie');
  await page.getByTestId('text-input').press('Enter');
  await page.getByText('pay mobile bill').click();
  await page.getByRole('listitem').filter({ hasText: 'pay mobile bill' }).getByTestId('todo-item-toggle').check();
  await page.getByRole('listitem').filter({ hasText: 'go to grocery' }).getByTestId('todo-item-toggle').check();
  await page.getByRole('link', { name: 'Completed' }).click();
  await page.getByRole('link', { name: 'Active' }).click();
  await expect(page.getByTestId('footer-navigation')).toContainText('Completed');
  await page.getByRole('link', { name: 'Completed' }).click();
  await page.getByRole('button', { name: 'Clear completed' }).click();
  await page.getByRole('link', { name: 'All' }).click();
  await expect(page.getByTestId('footer-navigation')).toBeVisible();
});