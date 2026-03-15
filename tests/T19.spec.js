// import { test, expect } from '@playwright/test';

// test("test", async ({ page }) => {
//     await page.goto('https://fat.surin.rmuti.ac.th/web/');
//     await page.getByText('ข่าวการศึกษา').first().scrollIntoViewIfNeeded();
//     await page.screenshot({ path: 'image/T19-1.png'});
//     await page.getByText('ข่าวการศึกษา').first().click({ force: true });
//     await page.getByText('ประกาศรายชื่อผู้ผ่านการคัดเลือกเข้าศึกษาและขึ้นทะเบียนเป็นนักศึกษา ระบบโควตา ปีการศึกษา 2569 รอบที่ 4').click({ force: true });
//     await await page.waitForTimeout(1000);
//     await expect(page.getByText('ประกาศรายชื่อผู้ผ่านการคัดเลือกเข้าศึกษาและขึ้นทะเบียนเป็นนักศึกษา ระบบโควตา ปีการศึกษา 2569 รอบที่ 4').first()).toBeVisible();
//     await page.screenshot({ path: 'image/T19-2.png'});
// }); 