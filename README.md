# Pink Book สมุดสุขภาพลูก

สมุดสุขภาพแม่และเด็กแบบดิจิทัล สองภาษา ไทย/อังกฤษ: วัคซีนเป็นสติกเกอร์สะสม กราฟการเติบโต WHO คัดกรองพัฒนาการ DSPM ยาน้ำเสริมธาตุเหล็ก ฟันน้ำนม และสรุปหน้าเดียวสำหรับหมอ
ใช้ได้ทั้งเป็นเว็บแอปที่ติดตั้งบนมือถือ (PWA) และเป็นแอป Android (APK / AAB) **ทำงานได้แม้ไม่มีอินเทอร์เน็ต**

A bilingual Thai/English digital mother-and-child health book. Runs as an installable web app (PWA) and as an Android app (APK / AAB). **Works fully offline.**

[อ่านภาษาไทย](#ภาษาไทย) · [English](#english)

---

## ภาษาไทย

### ในโปรเจกต์มีอะไรบ้าง

```
www/                    ตัวแอป (ใช้ไฟล์ชุดนี้ทั้งบนเว็บและใน Android)
  index.html            แอปทั้งหมด (ไฟล์เดียว)
  manifest.webmanifest  ข้อมูลสำหรับติดตั้งเป็นแอป
  sw.js                 service worker เก็บทุกไฟล์ไว้ในเครื่องเพื่อใช้ออฟไลน์ (สร้างอัตโนมัติ)
  native.js             ตัวเชื่อมเฉพาะในแอป Android (บันทึกไฟล์ผ่านเมนูแชร์)
  fonts/                ฟอนต์ Fredoka, Mitr, Sarabun ในตัว ไม่ต้องโหลดจาก Google
  icons/                ไอคอนช้างชมพู
android/                โปรเจกต์ Android (Capacitor)
assets/                 ภาพต้นฉบับไอคอนและหน้าเปิดแอปของ Android
scripts/                build-sw.mjs (สร้าง sw.js), make-icons.mjs (สร้างไอคอน)
tests/offline.test.mjs  ทดสอบว่าเปิดได้ ไม่มี error และใช้ออฟไลน์ได้ (Playwright)
.github/workflows/      สร้าง APK/AAB และขึ้น GitHub Pages อัตโนมัติ
```

### ออฟไลน์ใช้อะไรได้บ้าง

ใช้ได้ทั้งหมดโดยไม่ต้องมีเน็ต: บันทึกวัคซีน (พร้อมรูปสติกเกอร์) กราฟการเติบโต พัฒนาการ ฟัน ยาเสริมธาตุเหล็ก โหมดเด็ก เสียง สรุปสำหรับหมอ ไฟล์ปฏิทิน .ics และสำรอง/กู้คืนข้อมูลเป็นไฟล์ JSON ข้อมูลเก็บในเครื่อง (localStorage และ IndexedDB)

ส่วนที่ทำงานเฉพาะเมื่อเปิดแอปใน Claude (ในชุดนี้แอปจะแจ้งและให้ใช้แบบอื่นแทน ไม่ค้างหรือพัง):
- **สำเนาบนบัญชี Claude และครอบครัว (แชร์สมุดกับอีกคน)**: ต้องใช้บัญชี Claude ในชุดนี้ข้อมูลอยู่ในเครื่องเท่านั้น ใช้ "สำรองข้อมูล" เป็นไฟล์เพื่อย้ายเครื่องหรือส่งให้อีกคนกู้คืน
- **อ่านสติกเกอร์วัคซีนอัตโนมัติ**: ใช้ AI ของ Claude ในชุดนี้ยังถ่ายหรือเลือกรูปสติกเกอร์ได้ตามปกติ รูปถูกแนบเป็นหลักฐาน แล้วกรอกชื่อวัคซีน ยี่ห้อ และ Lot เอง (ดูหัวข้อ "อ่านสติกเกอร์ด้วย Gemini" ถ้าอยากเปิดใช้)
- **ลิงก์แหล่งอ้างอิง** และปุ่ม Google Calendar: เปิดได้เมื่อมีเน็ต

### เปิดในเครื่องตัวเอง

ต้องมี [Node.js 24](https://nodejs.org) ขึ้นไป

```bash
npm install
npm run serve        # เปิด http://localhost:8080
```

ถ้าแก้ไฟล์ใน `www/` ให้รัน `npm run build` ทุกครั้ง เพื่อให้ `sw.js` รู้ว่ามีเวอร์ชันใหม่ เครื่องที่ติดตั้งไว้จะอัปเดตเองเมื่อเปิดตอนมีเน็ต

### ขึ้น GitHub และ GitHub Pages

1. สร้าง repository ใหม่บน GitHub (ยังไม่ต้องใส่ README) แล้วในโฟลเดอร์นี้รัน
   ```bash
   git init
   git add .
   git commit -m "Pink Book offline bundle"
   git branch -M main
   git remote add origin https://github.com/<ชื่อผู้ใช้>/pink-book.git
   git push -u origin main
   ```
2. ใน repo ไปที่ **Settings > Pages > Build and deployment > Source** เลือก **GitHub Actions**
3. ทุกครั้งที่ push ขึ้น `main` workflow **Web app** จะทดสอบออฟไลน์แล้วขึ้นเว็บที่ `https://<ชื่อผู้ใช้>.github.io/pink-book/`
4. เปิดลิงก์นั้นบนมือถือ แล้วเลือก "เพิ่มลงในหน้าจอหลัก" (Android: เมนู ⋮ > ติดตั้งแอป, iPhone: ปุ่มแชร์ > เพิ่มไปยังหน้าจอโฮม) เปิดครั้งแรกตอนมีเน็ต หลังจากนั้นใช้ออฟไลน์ได้

### สร้าง APK

**แบบง่าย (ไม่ต้องติดตั้งอะไร): ให้ GitHub สร้างให้**
ทุกครั้งที่ push workflow **Android build** จะสร้างไฟล์ให้ เข้าไปที่แท็บ **Actions** > เลือกรอบล่าสุด > ส่วน **Artifacts** ดาวน์โหลด `pink-book-android-…` จะได้
- `pink-book-…-debug.apk` ติดตั้งลงมือถือ Android ได้เลย (เปิด "อนุญาตให้ติดตั้งแอปจากแหล่งนี้")
- `app-release*.apk` และ `app-release.aab` ไฟล์ release (จะ sign ให้เมื่อตั้งค่าคีย์ตามหัวข้อถัดไป)
- ถ้า push tag เช่น `git tag v1.0.0 && git push --tags` ไฟล์จะแนบไว้ในหน้า Releases ด้วย

**สร้างในเครื่องตัวเอง** ต้องมี Node.js 24, JDK 21 และ Android SDK (ติดตั้ง Android Studio ง่ายที่สุด)
```bash
npm install
npm run android:debug          # ได้ android/app/build/outputs/apk/debug/app-debug.apk
# หรือเปิดใน Android Studio:  npm run cap:sync && npx cap open android
```

### Sign ไฟล์ release และส่งขึ้น Google Play (ทำครั้งเดียว ทำเอง)

1. สร้างคีย์ (เก็บไฟล์และรหัสผ่านไว้ให้ดี ถ้าหายจะอัปเดตแอปเดิมไม่ได้ ห้าม commit ขึ้น git)
   ```bash
   keytool -genkeypair -v -keystore pinkbook-release.keystore -alias pinkbook \
     -keyalg RSA -keysize 2048 -validity 10000
   base64 -w0 pinkbook-release.keystore > keystore.b64     # macOS: base64 -i pinkbook-release.keystore -o keystore.b64
   ```
2. ใน repo ไปที่ **Settings > Secrets and variables > Actions > New repository secret** เพิ่ม 4 ค่า
   - `ANDROID_KEYSTORE_BASE64` = เนื้อหาไฟล์ `keystore.b64`
   - `ANDROID_KEYSTORE_PASSWORD` = รหัสผ่าน keystore
   - `ANDROID_KEY_ALIAS` = `pinkbook` (หรือชื่อที่ตั้งตอนสร้าง)
   - `ANDROID_KEY_PASSWORD` = รหัสผ่านของคีย์
3. ลบ `keystore.b64` ทิ้ง รอบถัดไป workflow จะได้ `app-release.apk` และ `app-release.aab` ที่ sign แล้ว
4. ส่ง `app-release.aab` ขึ้น Google Play Console (แนะนำให้เปิด Play App Signing) เลขเวอร์ชัน (versionCode) เพิ่มเองตามรอบของ workflow

**ก่อนส่ง Play ครั้งแรก**: ชื่อแพ็กเกจตอนนี้คือ `th.pinkbook.app` ถ้าจะเปลี่ยนต้องเปลี่ยนก่อนอัปโหลดครั้งแรก (หลังจากนั้นเปลี่ยนไม่ได้) แก้ที่ `capacitor.config.json` และ `android/app/build.gradle` (applicationId, namespace) แล้วย้ายโฟลเดอร์ `MainActivity.java` ให้ตรง

### อ่านสติกเกอร์ด้วย Gemini (ไม่บังคับ)

ใน `www/index.html` มีค่า `GEMINI_KEY=''` ถ้าใส่คีย์ Gemini API แอปจะอ่านสติกเกอร์ผ่าน Google Gemini เมื่อมีเน็ต
**ระวัง**: คีย์ที่ใส่ในไฟล์นี้ใครก็อ่านได้ ทั้งจากเว็บ GitHub Pages และจากไฟล์ APK อย่าใส่คีย์ลง repo สาธารณะ ถ้าจะใช้ ควรจำกัดคีย์ให้ใช้ได้เฉพาะ API นี้และตั้งวงเงิน หรือทำ build ส่วนตัว และรูปสติกเกอร์จะถูกส่งไปที่ Google

### อัปเดตแอปจากเวอร์ชันใน Claude

ถ้าแก้แอปใน Claude แล้วอยากนำมาใส่ชุดนี้ ให้แทน `www/index.html` ด้วยไฟล์ใหม่ แล้วแก้ 3 จุดเดิม (มีคอมเมนต์กำกับ): เปลี่ยนลิงก์ฟอนต์ Google เป็น `fonts/fonts.css` พร้อม manifest และไอคอน, เพิ่มบรรทัดแรกของ `saveFile` ให้เรียก `window.PBNative`, และเพิ่ม `native.js` กับการลงทะเบียน service worker ท้ายไฟล์ จากนั้น `npm run build` และ `npm test`

### ทดสอบ

```bash
npm install
npx playwright install chromium
npm test        # เปิดแอป ตรวจ error ตัดเน็ตและปิดเซิร์ฟเวอร์ แล้วตรวจว่ายังเปิดและใช้งานได้
```

> ข้อมูลในแอปช่วยบันทึกและเตือนความจำ ไม่ใช้แทนการตรวจและคำแนะนำของแพทย์

---

## English

### What's in the project

| Path | What it is |
|---|---|
| `www/` | The app, used by both the web build and Android: `index.html` (the whole app), `manifest.webmanifest`, `sw.js` (offline cache, generated), `native.js` (Android-only save bridge), bundled `fonts/` and `icons/` |
| `android/` | Android project (Capacitor 9) |
| `assets/` | Source images for the Android icon and splash screen |
| `scripts/` | `build-sw.mjs` regenerates `sw.js`; `make-icons.mjs` redraws the icons |
| `tests/offline.test.mjs` | Playwright test: loads with no errors, then works with the network off |
| `.github/workflows/` | Builds the APK/AAB and deploys to GitHub Pages |

### What works offline

Everything you record: vaccines (with sticker photos), growth charts, DSPM development, teeth, iron drops, kids mode, sounds, the doctor's summary, calendar (.ics) files, and JSON backup/restore. Data stays on the device (localStorage and IndexedDB). Fonts are bundled, so nothing is loaded from Google.

Features that only work when the app runs inside Claude degrade gracefully here:
- **Claude-account copy and Family sharing** need a Claude account. In this build data stays on the device; use *Back up* / *Restore* to move it or share it.
- **Automatic sticker reading** uses Claude's vision. Here you can still take or choose the sticker photo (attached as proof) and type the vaccine, brand and lot. See "Gemini sticker reading" to enable an alternative.
- **Reference links** and the Google Calendar button open when online.

### Run locally

Requires Node.js 24+.

```bash
npm install
npm run serve        # http://localhost:8080
```

After changing anything in `www/`, run `npm run build` so `sw.js` gets a new version; installed copies update on their next online launch.

### Publish on GitHub Pages

1. Create an empty GitHub repository, then in this folder: `git init && git add . && git commit -m "Pink Book offline bundle" && git branch -M main && git remote add origin https://github.com/<user>/pink-book.git && git push -u origin main`.
2. Repo **Settings > Pages > Source: GitHub Actions**.
3. Every push to `main` runs **Web app**: offline test, then deploy to `https://<user>.github.io/pink-book/`.
4. Open it on a phone and install it (Android: ⋮ > Install app; iPhone: Share > Add to Home Screen). Open once online; it works offline after that.

### Build the APK

**On GitHub (nothing to install):** every push runs **Android build**. Open **Actions** > latest run > **Artifacts** > `pink-book-android-…`:
- `pink-book-…-debug.apk`: install directly on an Android phone.
- `app-release*.apk` / `app-release.aab`: release builds (signed once the secrets below are set).
- Pushing a tag like `v1.0.0` also attaches the files to a GitHub Release.

**Locally:** Node.js 24, JDK 21 and the Android SDK (Android Studio is easiest).
```bash
npm install
npm run android:debug          # android/app/build/outputs/apk/debug/app-debug.apk
# or: npm run cap:sync && npx cap open android
```

### Release signing and Google Play (one-time, done by you)

1. Create a keystore. Keep it and its passwords safe (lose them and you cannot update the app); never commit them.
   ```bash
   keytool -genkeypair -v -keystore pinkbook-release.keystore -alias pinkbook -keyalg RSA -keysize 2048 -validity 10000
   base64 -w0 pinkbook-release.keystore > keystore.b64
   ```
2. Add four repository secrets (**Settings > Secrets and variables > Actions**): `ANDROID_KEYSTORE_BASE64` (contents of `keystore.b64`), `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS`, `ANDROID_KEY_PASSWORD`.
3. Delete `keystore.b64`. The next run produces signed `app-release.apk` and `app-release.aab`.
4. Upload `app-release.aab` to the Play Console (Play App Signing recommended). `versionCode` follows the workflow run number.

The package name is `th.pinkbook.app`. To change it, do so **before the first Play upload**: `capacitor.config.json`, `android/app/build.gradle` (`applicationId`, `namespace`) and the `MainActivity.java` folder.

### Gemini sticker reading (optional)

`www/index.html` has `GEMINI_KEY=''`. With a Gemini API key the app reads stickers through Google Gemini when online. **Anyone can read a key placed there**, from the Pages site or the APK: don't put one in a public repo; restrict and cap it, or keep it to a private build. Sticker photos are then sent to Google.

### Updating from the Claude version

Replace `www/index.html` with the new file and reapply the three marked changes: local `fonts/fonts.css` plus manifest/icons in `<head>`, the `window.PBNative` line at the start of `saveFile`, and the `native.js` + service-worker scripts before `</body>`. Then `npm run build` and `npm test`.

### Test

```bash
npm install && npx playwright install chromium && npm test
```

### License

Not chosen yet; see [LICENSE.md](LICENSE.md). Fonts are under the SIL Open Font License 1.1 (`www/fonts/LICENSES/`).

> This app helps you keep records and reminders; it does not replace a doctor's check-up or advice.
