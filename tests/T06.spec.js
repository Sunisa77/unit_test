// import { test, expect } from '@playwright/test';

// test("open", async ({ page }) => {
//     await page.goto('https://fat.surin.rmuti.ac.th/web/');
//     await page.screenshot({ path: 'image/T06-1.png'});
//     await page.locator('nav').getByText('หลักสูตรที่เปิดสอน').hover();
//     await page.waitForTimeout(5000);
//     await expect(page.getByText('ระดับประกาศนียบัตรวิชาชีพชั้นสูง (ปวส.)')).toBeVisible();
//     await page.getByText('ระดับประกาศนียบัตรวิชาชีพชั้นสูง (ปวส.)').hover(); 
//     await expect(page.getByRole('link', { name: 'สาขาวิชาพืชศาสตร์' })).toBeVisible();
//     await page.screenshot({ path: 'image/T06-2.png'});
// }); 