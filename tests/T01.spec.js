// import { test, expect } from '@playwright/test';

// //T01 เมื่อพิมพ์ URL เว็บไซต์ในเว็บเบราว์เซอร์ ระบบต้องสามารถเข้าสู่หน้าเว็บไซต์หลักได้อย่างถูกต้อง

// test("URL", async ({ page }) => {
//     await page.goto('https://fat.surin.rmuti.ac.th/web/');
//     await expect(page).toHaveURL('https://fat.surin.rmuti.ac.th/web/');
//     await expect(page).toHaveTitle('คณะเกษตรศาสตร์และเทคโนโลยี มทร.อีสาน วข.สุรินทร์ – "สร้างนักปฏิบัติ นวัตกร และผู้ประกอบการด้านการเกษตรและด้านเทคโนโลยี เป็นที่พึ่ง ทางวิชาการของสังคม"');
//     await page.screenshot({ path: 'image/T01.png'});
// });