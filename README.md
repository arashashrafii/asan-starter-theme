# AsanStarter v1.0.0

Official bilingual (**Persian / English**) Starter Hugo theme for **Asan Studio**, implementing **Studio Theme Contract v1** with built-in **Light & Dark** themes and 100% offline assets.

- Repository: https://github.com/arashashrafii/asan-theme-atelier
- License: MIT — Copyright (c) 2026 Arash Ashrafi. See [LICENSE](LICENSE).

---

## ویژگی‌ها

- ساختار استاندارد Hugo (`theme.json`, `hugo.json`, `theme.toml`, `layouts/`, `assets/`, `static/`, `exampleSite/`)
- دوزبانهٔ کامل (**انگلیسی LTR به‌عنوان پیش‌فرض** در `/` و **فارسی RTL** در `/fa/`) همراه داده‌های نمونهٔ دوزبانه (`assets/studio.json` و `assets/studio.fa.json`)
- **تم روشن و تیره (Light & Dark Mode)** مبتنی بر متغیرهای CSS و انتخابگر ذخیره‌شونده در مرورگر با حفظ توکن‌های رنگ قرارداد
- سازگاری کامل با قرارداد نسخهٔ ۱ Asan Studio برای صفحه‌ها، مجموعه‌ها، آیتم‌ها، نام سایت، لوگو و آیکون سایت
- بسته‌بندی کاملاً آفلاین بدون CDN (فونت‌های محلی `Noto Sans Arabic` و `Noto Naskh Arabic`، فاوآیکون و تصاویر نمونه در `static/`)

---

## ساخت مستقل با Hugo

برای پیش‌نمایش و ساخت مستقل نمونهٔ دوزبانه با Hugo (بدون نیاز به داشبورد):

```bash
hugo server -s exampleSite --themesDir ../.. --theme "$(basename "$PWD")"
# یا خروجی ایستا (تولید همزمان نسخهٔ انگلیسی / و فارسی /fa/):
hugo -s exampleSite --themesDir ../.. --theme "$(basename "$PWD")" -d ../public-demo
```

---

## راهنمای ساخت قالب جدید از روی AsanStarter

برای ساخت یک قالب تازه ویژهٔ Asan Studio از روی این Starter (از طریق دکمهٔ **Use this template** در GitHub):

1. **شناسه (`id`) را تغییر دهید:**
   در فایل `theme.json` مقدار `id` را به یک نام یکتا با حروف کوچک و خط تیره تغییر دهید (الگوی مجاز: `^[a-z0-9]+(?:-[a-z0-9]+)*$`، برای مثال `"my-editorial"`).
2. **نام (`name`) و توضیح (`description`) را به‌روزرسانی کنید:**
   مقدار `name` (نام نمایشی قالب) و `description` را متناسب با قالب خود ویرایش کنید.
3. **دسته‌بندی‌ها (`categories` / `category`) و رنگ‌ها (`tokens`, `darkTokens`) را تنظیم کنید:**
   آرایهٔ `categories` را مشخص کنید (مثلاً `["portfolio", "editorial"]`)، `category` را روی دستهٔ اصلی قرار دهید و توکن‌های رنگ روشن/تیره را تنظیم کنید.
4. **تصویر پیش‌نمایش (`preview.png`) را جایگزین کنید:**
   فایل `preview.png` در ریشهٔ قالب را با تصویر واضح جدید جایگزین کنید و در `theme.json` مقدار `"preview": "preview.png"` را حفظ کنید.
5. **نسخه (`version`) و انتشار Release با ZIP و SHA-256:**
   - مقدار `version` در `theme.json` را به‌روزرسانی کنید (مثلاً `"1.0.0"`).
   - فایل‌های قالب را در یک آرشیو `.zip` بسته‌بندی کرده، هش `sha256` آن را محاسبه و در GitHub Release منتشر کنید و تگ `asan-studio-theme` را روی مخزن قرار دهید.

---

## Creating a New Theme from AsanStarter (Quick Guide)

1. Click **Use this template** on GitHub to create your repository and add the `asan-studio-theme` topic.
2. Update `theme.json`:
   - `id`: unique lowercase kebab-case slug (`^[a-z0-9]+(?:-[a-z0-9]+)*$`)
   - `name`: human-readable theme name
   - `categories` & `category`: list of categories (e.g. `["portfolio", "blog"]`)
   - `preview`: path to `preview.png` (replace `preview.png` at repo root)
   - `version`: semantic version (e.g. `"1.0.0"`)
   - `tokens` & `darkTokens`: default light & dark `background`, `foreground`, `accent` hex colors
3. Keep all assets, fonts, and images local under `static/` (no external CDN dependencies).
4. Tag a GitHub Release (`v1.0.0`) with your theme `.zip` archive and its `SHA-256` digest.
