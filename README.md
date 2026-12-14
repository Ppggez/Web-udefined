# Udefined Tech Academy — Website

## วิธีเปิดเว็บ (http://localhost:8080)

**วิธีที่ 1 (แนะนำ):** ดับเบิลคลิก `start-server.bat`
→ เบราว์เซอร์จะเปิด http://localhost:8080 ให้อัตโนมัติ
→ ถ้าจะหยุด ให้ปิดหน้าต่างดำ หรือกด `Ctrl+C`

**วิธีที่ 2 (VS Code):** เปิดโฟลเดอร์ `Web_udefined` แล้วคลิก **Go Live** (ส่วนขยาย Live Server)
ระบบตั้งค่าไว้ใน `.vscode/settings.json` ให้ใช้พอร์ต 8080 และเปิดโฟลเดอร์ `website_blog`

> ไม่ต้องติดตั้งโปรแกรมเพิ่ม เพราะ `server.ps1` ใช้ PowerShell ที่มากับ Windows
> ถ้าพอร์ต 8080 ไม่ว่าง ให้ใช้: `powershell -ExecutionPolicy Bypass -File server.ps1 -Port 8081`

## โครงสร้างไฟล์

```
Web_udefined/
├─ start-server.bat        ดับเบิลคลิกเพื่อเปิดเว็บ
├─ server.ps1              เซิร์ฟเวอร์ localhost
├─ README.md
├─ _archive/               ไฟล์ที่ไม่ได้ใช้แล้ว (ไม่ต้องอัปโหลดขึ้นเว็บ ลบได้ถ้าไม่ต้องการ)
└─ website_blog/           ← ไฟล์เว็บทั้งหมด (อัปโหลดโฟลเดอร์นี้ขึ้นโฮสต์)
   ├─ index.html           หน้าแรก
   ├─ camp-detail.html     รายละเอียดค่าย   (?camp=...)
   ├─ article-detail.html  รายละเอียดบทความ (?article=...)
   ├─ ebook.html           ร้าน E-Book
   ├─ register.html        แบบฟอร์มสมัครค่าย
   ├─ quotation.html       แบบฟอร์มขอใบเสนอราคา
   ├─ css/
   │  ├─ style.css         สไตล์หลัก (สี ตัวอักษร header footer ทุกส่วน)
   │  ├─ responsive.css    มือถือ / แท็บเล็ต
   │  ├─ forms.css         หน้า register + quotation
   │  ├─ article-detail.css
   │  └─ ebook.css
   ├─ js/
   │  ├─ main.js           เมนูมือถือ, ปีใน footer, เลือกค่ายอัตโนมัติ (ทุกหน้า)
   │  ├─ camp-detail.js    แสดงเนื้อหาค่าย + สไลด์รูป
   │  ├─ article-detail.js แสดงเนื้อหาบทความ
   │  ├─ ebook.js          ข้อมูล E-Book + ระบบอ่านตัวอย่าง/สั่งซื้อ
   │  ├─ register.js       ส่งฟอร์มสมัคร → Google Sheets
   │  └─ quotation.js      ส่งฟอร์มใบเสนอราคา → Google Sheets
   └─ images/
      ├─ logo.jpg
      ├─ articles/         article-1 … article-6
      ├─ gallery/          รูปในส่วน "รีวิวและภาพบรรยากาศ"
      └─ camps/
         ├─ ai-data/  arduino/  3d-printing/
         └─ sut-camp/  kkbs-camp/  japan-camp/
```

## รหัสค่ายและบทความ

| ค่าย | ลิงก์ |
|---|---|
| AI & Data Science | `camp-detail.html?camp=ai-data` |
| Arduino / Robotic Coding | `camp-detail.html?camp=arduino` |
| Workshop 3D Printing | `camp-detail.html?camp=3d-printing` |
| SUT Camp | `camp-detail.html?camp=sut-camp` |
| KKBS Camp | `camp-detail.html?camp=kkbs-camp` |
| Summer Camp Japan | `camp-detail.html?camp=japan-camp` |

บทความ: `ai-education`, `choose-camp`, `future-skills`, `mou-sarasas`, `coding-award`, `japan-camp`
(ลิงก์รหัสเดิม เช่น `?camp=activity-4` หรือ `?article=ai` ยังเปิดได้ ระบบจะพาไปหน้าใหม่ให้)

ปุ่ม "สมัครเข้าร่วมค่ายนี้" ในหน้าค่าย จะเปิด `register.html?camp=...` และเลือกค่ายในฟอร์มให้อัตโนมัติ

## การแก้ไขเนื้อหา

- **ค่าย:** แก้ใน `camp-detail.html` ที่ `<template id="camp-...">`
  ข้อความอยู่ใน `.content-source` ส่วนรูปสไลด์อยู่ใน `.slides-source`
- **บทความ:** แก้ใน `article-detail.html` ที่ `<template id="article-...">`
  หัวข้อ รูป และหมวดหมู่อยู่ใน `data-*`
  ถ้าแก้หัวข้อหรือคำโปรย ให้แก้การ์ดใน `index.html` ให้ตรงกันด้วย
- **E-Book / ข้อมูลชำระเงิน:** แก้ `PAYMENT_CONFIG` และ `ebooks` ใน `js/ebook.js`
  ⚠️ เลขบัญชีและ PromptPay ตอนนี้ยังเป็น **ค่าตัวอย่าง** ต้องเปลี่ยนก่อนเปิดขายจริง
- **รูปภาพ:** ตั้งชื่อไฟล์เป็นตัวพิมพ์เล็ก ไม่มีช่องว่าง เช่น `images/camps/ai-data/ai-5.jpg`
  ควรย่อรูปให้ไม่เกินประมาณ 300 KB และกว้างไม่เกิน 1600 px
  เพราะบนโฮสต์ Linux ชื่อไฟล์ต้องตรงกันทุกตัวอักษร (`A.JPG` ≠ `a.jpg`)

## แบบฟอร์ม

ทั้งสองฟอร์มส่งข้อมูลไป Google Apps Script → Google Sheets
URL ตั้งค่าอยู่ใน `js/register.js` และ `js/quotation.js`
ระบบส่งแบบ `no-cors` จึงยืนยันผลจากฝั่งเว็บไม่ได้ ควรตรวจข้อมูลใน Google Sheets เป็นระยะ
