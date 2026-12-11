# Mariam's Modest Wear

> *Modest in every detail. Elegant at every moment.*

A responsive online boutique website for **Mariam's Modest Wear**, a modest fashion brand based in Freetown, Sierra Leone. Customers can browse elegant, affordable outfits with prices in NLe, filter the collection by category or occasion, add items to a cart, check out through WhatsApp, leave reviews, and send enquiries.

This is my capstone project for the Ruqayyah Foundation Web Development course (12 lessons).

| | |
| --- | --- |
| **Developer** | Mariam Dolly Mans-Khanu |
| **Live website** | https://mariams-modest-wear-capstone.vercel.app |
| **GitHub repository** | https://github.com/mariamdollymanskhanu-arch/Mariams-Modest-Wear |
| **Status** | Complete: all 12 milestones finished ✅ |

---

## 1. Project Brief

| Item | Details |
| --- | --- |
| **Project name** | Mariam's Modest Wear |
| **Audience** | Hijabis and women who love modest fashion in Freetown and across Sierra Leone, including students, working women, brides and Eid shoppers |
| **Main goal** | Show elegant, affordable modest outfits and make it easy to order through WhatsApp or the contact form |
| **Sections** | Home, Signature Edit, Occasions, Collection, About, Reviews, Customer Care, Contact |

---

## 2. Why I Chose This Project

Many hijabis in Sierra Leone want to look stylish and professional at college, at work, at weddings and during Eid, but finding modest outfits that are both **elegant and affordable** is hard. Most small boutiques sell only through WhatsApp statuses and social media, where prices get lost and it is difficult to see the full range. I wanted to build something I care about, that a real business could use, and that shows modest fashion can be classy and confident.

---

## 3. Problems the Website Solves

| Problem | How the website solves it |
| --- | --- |
| Hard to find modest outfits that still look stylish | Outfits are grouped by occasion: Weddings, Eid, Iftar, Work, College and Everyday |
| Prices and products get lost in WhatsApp chats | Every product is shown in one place with a photo and a clear price in NLe |
| Ordering is slow and confusing | A cart totals the order and sends the full list to Mariam on WhatsApp in one tap |
| Customers are unsure how to pay or get delivery | Customer Care explains delivery, pickup, Orange Money, Afrimoney and cash |
| Enquiries get forgotten | The contact form checks details and saves every message in the Supabase database |
| New customers can't tell if the shop is trustworthy | Customers can leave star ratings and honest reviews |
| Most customers shop on their phones | Mobile-first, responsive design with a phone menu |

---

## 4. Who It Is For

- **College hijabis** who want modest, comfortable outfits for lectures
- **Working women** who want to look modest and professional at the office
- **Brides and wedding guests** looking for elegant occasion wear
- **Eid, Iftar and Islamic event shoppers**
- **Any woman who loves modest fashion**, anywhere in Sierra Leone

---

## 5. Features

- Sticky header with an original SVG logo, navigation and a cart icon with item counter
- Phone menu (☰) that opens and closes with JavaScript
- Hero section with an arched photo and "Shop Now" / "Explore Abayas" buttons
- **Signature Edit**: four handpicked featured pieces
- **Shop by Occasion** photo tiles that filter the collection
- **Collection** built by JavaScript from one product array (`renderServices`), with category filter buttons
- **Shopping cart**: add, increase, decrease and remove items, total in NLe, saved after refresh
- **Checkout on WhatsApp**: sends the full order list and total to Mariam
- **Customer reviews** with 1–5 star ratings and an average score
- **Contact form** with Sierra Leone phone validation and a clear thank-you message (`saveMessage`)
- **Customer Care**: How to Order, Track an Order, Delivery & Returns, Privacy Policy, Terms & Conditions
- Floating WhatsApp chat button
- Fully responsive on phone, tablet and desktop

**Why WhatsApp checkout instead of card payment:** most customers in Sierra Leone order boutique items through WhatsApp and pay with Orange Money, Afrimoney or cash. The site supports the way customers actually buy.

---

## 6. Technologies and Tools Used

| Tool | What I used it for |
| --- | --- |
| **HTML5** | Page structure, semantic elements (`header`, `nav`, `main`, `section`, `article`, `footer`) and forms |
| **CSS3** | Colours, fonts, spacing, Flexbox, CSS Grid, media queries and animations |
| **JavaScript** | Product rendering, filters, cart, WhatsApp checkout, phone menu and form validation |
| **Supabase** | Online database: `services` (products), `messages` (enquiries) and `reviews`, protected by Row Level Security |
| **Git & GitHub** | Version control with meaningful commits for every milestone |
| **Vercel** | Free hosting; redeploys automatically after every push to GitHub |
| **VS Code + Live Server** | Code editor and live preview |
| **Google Fonts** | Cormorant Garamond (headings) and Jost (body text) |
| **Claude (AI assistant)** | Planning, explanations and code suggestions (see AI-Use Note) |

---

## 7. Visual Identity

A warm, elegant palette with **gold as the signature accent**. Gold represents celebration (Eid and weddings) and luxury; ivory and cocoa keep the design calm, classy and easy to read.

| Colour | Hex | Where it is used | Why I chose it |
| --- | --- | --- | --- |
| Ivory Silk | `#F7F2EA` | Page background | Soft and warm; lets the clothes stand out |
| Cocoa | `#4A3A32` | Text, buttons, footer | Classic and grounded, like a black abaya but warmer |
| Soft Gold | `#B08D57` | Labels, borders, logo, stars | Elegance and celebration without being loud |
| Sand | `#EDE4D8` | Alternate section backgrounds | Gently separates sections |

**Fonts:** *Cormorant Garamond* gives headings a boutique feel; *Jost* keeps body text clean on phones.
**Accessibility:** strong text contrast, alt text on every product photo, labels on every form field, keyboard focus outlines and screen-reader labels on icon buttons.

---

## 8. Project Structure

```
Mariams-Modest-Wear/
├── index.html    → page structure and content
├── style.css     → all styling and responsive layout
├── script.js     → product data and all interaction
├── README.md     → this file
├── QA-CHECKLIST.md → accessibility and testing checklist
└── images/       → 18 compressed product and banner photos
```

---

## 9. How to Run the Project Locally

1. Download or clone this repository.
2. Open the folder in **VS Code**.
3. Install the **Live Server** extension.
4. Right-click `index.html` and choose **Open with Live Server**.

---

## 10. Milestone Progress

| # | Milestone | Status |
| --- | --- | --- |
| 1 | Choose the project (project brief) | ✅ Done |
| 2 | Build the HTML structure | ✅ Done |
| 3 | Improve semantics and add forms | ✅ Done |
| 4 | Add a visual identity | ✅ Done |
| 5 | Make it responsive | ✅ Done |
| 6 | Prepare for JavaScript | ✅ Done |
| 7 | Add meaningful interaction | ✅ Done |
| 8 | Git and GitHub | ✅ Done |
| 9 | AI-rebuilt capstone (RISEN prompt) | ✅ Done |
| 10 | Connect to a database (Supabase) | ✅ Done |
| 11 | Deploy and QA | ✅ Done |
| 12 | Final submission and presentation | ✅ Done |

---

## 11. AI Workflow: RISEN Prompt

I used this RISEN prompt to guide the AI-assisted rebuild of my capstone:

- **Role:** Act as a patient web development tutor and senior front-end developer.
- **Instructions:** Help me rebuild my capstone website, Mariam's Modest Wear, using only HTML, CSS and plain JavaScript, explaining every part in simple words so I can present it.
- **Steps:** (1) Store all products in one JavaScript array. (2) Write a `renderServices` function that builds the product cards from that array. (3) Add category and occasion filters. (4) Handle the contact form with a `saveMessage` function that validates the fields and shows a thank-you message. (5) Keep all JavaScript in `script.js`.
- **End goal:** A clean, responsive, accessible boutique website that I fully understand and that is ready to connect to a Supabase database in Lesson 10.
- **Narrowing:** No frameworks or libraries; prices in NLe; Sierra Leone phone numbers; WhatsApp checkout instead of card payment; beginner-friendly comments; no code I cannot explain.

---

## 12. AI-Use Note

I used **Claude** (an AI assistant by Anthropic) as a tutor and pair programmer. It helped me plan the project, explained each concept step by step, and suggested code for each milestone. Claude also helped me prepare the presentation slides and practice questions.

**What the generated code does:** the product list comes from one JavaScript array and is displayed by `renderServices`, which also powers the category filters and the cart. The contact form is handled by `saveMessage`, which checks the details and shows a thank-you message.

**What I decided and changed myself:** I chose the brand, products, prices, colours and all photos, and I directed many changes to the design: removing the long menu, adding a cart and Customer Care section, placing the reviews beside the form, compressing sections, replacing photos with Black models and removing unsuitable images. I typed and tested every change in VS Code and can explain every part of the code. I did not use AI to write customer reviews; all reviews come from real visitors.

---

## 13. Presentation and Next Improvement

- **Presentation:** a 10-slide deck with a live demo of the responsive layout, the cart and WhatsApp checkout, and a message saved to Supabase. The last slide has a QR code to the live site.
- **Next improvement:** a private admin page where Mariam signs in to add products, change prices and read enquiries without opening Supabase.
- **Feedback received:** *(to be added after presentation day)*

---

## 14. Challenges and Solutions

| Challenge | How I solved it |
| --- | --- |
| Images did not appear on the page | Windows was hiding file extensions, so files were really named `hero.jpg.jpeg`. I found the real names in VS Code and renamed them. |
| GitHub upload kept failing (error 408) | My photos were several MB each. I compressed all 18 photos to about 1.3 MB in total and committed again. |
| The site had 337 errors after an update | I had pasted JavaScript into `style.css`. I learned to check the file name and first line before pasting. |
| Reviews disappeared after refreshing | They were only stored in the page's memory. I connected Supabase so reviews are saved in the `reviews` table for every visitor. |
| The site could show a blank page if the database was down | I added a 4-second time limit and a backup product list, with clear error messages. |

---

## 15. Image Credits

- Unsplash: Abayas Boutique, Luthfi Ali Qodri, Redd Francisco
- Pexels: cottonbro studio
- Other product photos were collected from Pinterest for educational purposes only. All rights belong to their original owners.
- Logo: original SVG design by Mariam Dolly Mans-Khanu.

---

## 16. Contact

**Mariam's Modest Wear**
📍 Mongegba Garage, off Grafton, Freetown, Sierra Leone
📞 Phone & WhatsApp: 072 320 584
✉️ mariamdollymanskhanu@gmail.com
🚚 Delivery nationwide · Pickup in Freetown
💳 Orange Money · Afrimoney · Cash

---

© 2026 Mariam Dolly Mans-Khanu. Built as a capstone project for the Ruqayyah Foundation Web Development course.