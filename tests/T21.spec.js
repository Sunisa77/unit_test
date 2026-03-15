import { test, expect } from '@playwright/test';

test("search course", async ({ page }) => {

    await page.goto('https://fat.surin.rmuti.ac.th/web/');
    await page.getByRole('searchbox').fill('หลักสูตรที่เปิดสอน');
    await page.screenshot({ path: 'image/T21-1.png'});
    await page.keyboard.press('Enter');
    await page.waitForTimeout(10000);
    await expect(page.getByText('หลักสูตรที่เปิดสอน').nth(3)).toBeVisible();
    await page.screenshot({ path: 'image/T21-2.png'});

});