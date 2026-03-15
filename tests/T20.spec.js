// import { test, expect } from '@playwright/test';

// test("test", async ({ page }) => {
//     await page.goto('https://fat.surin.rmuti.ac.th/web/');
//     await page.getByText('รางวัลความภาคภูมิใจ').first().scrollIntoViewIfNeeded();
//     await page.screenshot({ path: 'image/T20-1.png'});
//     await page.getByText('รางวัลความภาคภูมิใจ').first().click({ force: true });
//     await page.getByText('นักศึกษาได้รับโล่เชิดชูเกียรติ “นักศึกษาผู้มีผลงานดีเด่นด้านศิลปวัฒนธรรม”').click({ force: true });
//     await await page.waitForTimeout(1000);
//     await expect(page.getByText('นักศึกษาได้รับโล่เชิดชูเกียรติ “นักศึกษาผู้มีผลงานดีเด่นด้านศิลปวัฒนธรรม”').first()).toBeVisible();
//     await page.screenshot({ path: 'image/T20-2.png'});
// }); 