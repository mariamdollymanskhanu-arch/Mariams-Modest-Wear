# QA & Accessibility Checklist: Mariam's Modest Wear

Milestone 11: Deploy and QA
Live URL: https://mariams-modest-wear-capstone.vercel.app
Tested by: Mariam Dolly Mans-Khanu

---

## 1. Accessibility

| Check | Result |
| --- | --- |
| Automated audit with **axe** at 1440px (laptop) and 390px (phone) | ✅ 0 violations |
| Page language set: `<html lang="en">` | ✅ |
| Exactly one `<h1>`; headings in order (h1 → h2 → h3 → h4) | ✅ |
| Every product and section photo has descriptive **alt text**; decorative tile photos use `alt=""` | ✅ |
| Every form field has a `<label>`; star rating grouped in a `<fieldset>` with `<legend>` | ✅ |
| Text colour contrast meets **WCAG AA** (deep gold `#7A5C30` on ivory = 5.5 : 1) | ✅ |
| Visible gold focus outline when using the **Tab** key | ✅ |
| "Skip to main content" link for keyboard users | ✅ |
| Menu button uses `aria-expanded` and `aria-controls`; icon buttons have screen-reader text | ✅ |
| Form and cart messages announced to screen readers (`aria-live`) | ✅ |
| Cart closes with the **Escape** key | ✅ |
| Customer text shown safely (`textContent` / `escapeHTML`), so no code can be injected | ✅ |

## 2. Page title, description and sharing

| Check | Result |
| --- | --- |
| Meaningful `<title>`: "Mariam's Modest Wear \| Elegant Modest Fashion in Freetown" | ✅ |
| `<meta name="description">` for Google results | ✅ |
| Open Graph tags for a preview card when shared on WhatsApp/Facebook | ✅ |
| Browser tab icon (gold M logo) | ✅ |

## 3. Performance and images

| Check | Result |
| --- | --- |
| All 18 photos resized to max 1200px and compressed: about **1.3 MB in total** (one photo was 3.4 MB before) | ✅ |
| Images below the hero use `loading="lazy"` | ✅ |
| Products still show if the database is slow or offline (4-second limit, then backup list) | ✅ |

## 4. Functional tests

| Feature | Test | Result |
| --- | --- | --- |
| Navigation | Every menu link scrolls to the right section | ✅ |
| Phone menu | ☰ opens, ✕ closes, tapping a link closes it | ✅ |
| Products | 12 products load from the Supabase `services` table | ✅ |
| Filters | Category buttons and occasion tiles show the right products | ✅ |
| Cart | Add, +, −, Remove, NLe total; cart kept after refresh | ✅ |
| Checkout | Opens WhatsApp to 072 320 584 with the full order typed in | ✅ |
| Contact form | Empty or wrong fields show red messages; valid form saves to `messages` and shows thank-you | ✅ |
| Reviews | Missing stars shows an error; valid review saves to `reviews` and the average updates | ✅ |
| Database offline | Clear error messages; products shown from backup | ✅ |

## 5. Device testing (on the live site)

| Device / browser | Result |
| --- | --- |
| Android phone, Chrome | ⬜ |
| Laptop, Chrome | ⬜ |
| Laptop, Microsoft Edge | ⬜ |
| Chrome DevTools at 390px, 768px and 1440px | ⬜ |

## 6. Console

| Check | Result |
| --- | --- |
| No red errors in the Console on the live site | ⬜ |
| "Loaded 12 products from Supabase." appears | ⬜ |