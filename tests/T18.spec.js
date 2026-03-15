// import { test, expect } from '@playwright/test';

// test("test", async ({ page }) => {
//     await page.goto('https://fat.surin.rmuti.ac.th/web/');
//     await page.getByText('ข่าวกิจกรรม').first().scrollIntoViewIfNeeded();
//     await page.screenshot({ path: 'image/T18-1.png'});
//     await page.getByText('ข่าวกิจกรรม').first().click({ force: true });
//     await page.getByText('โครงการประกวดผลงานโครงงานสหกิจศึกษา ประจำปีการศึกษา 2568').click({ force: true });
//     await await page.waitForTimeout(1000);
//     await expect(page.getByText('โครงการประกวดผลงานโครงงานสหกิจศึกษา ประจำปีการศึกษา 2568').first()).toBeVisible();
//     await page.screenshot({ path: 'image/T18-2.png'});
// }); 