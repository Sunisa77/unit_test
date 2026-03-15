// import { test, expect } from '@playwright/test';

// test("open", async ({ page }) => {
//     await page.goto('https://fat.surin.rmuti.ac.th/web/');

//     await page.screenshot({ path: 'image/T07-1.png' });

//     await page.locator('nav').getByText('หลักสูตรที่เปิดสอน').hover();
//     await page.getByText('ระดับประกาศนียบัตรวิชาชีพชั้นสูง (ปวส.)').hover();
//     await page.getByRole('link', { name: 'สาขาวิชาพืชศาสตร์' }).click({ force: true });
//     await page.waitForTimeout(15000);
//     await page.screenshot({ path: 'image/T07-2.png' });
// });