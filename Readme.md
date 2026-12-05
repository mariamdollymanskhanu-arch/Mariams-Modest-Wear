# Mariam's Modest Wear

> *Modest in every detail. Elegant at every moment.*

A responsive online boutique website for **Mariam's Modest Wear**, a modest fashion brand based in Freetown, Sierra Leone. Customers can browse elegant, affordable outfits with prices in NLe, filter the collection, leave reviews, and order easily through WhatsApp or the contact form.

This is my capstone project for the Ruqayyah Foundation Web Development course (12 lessons).

| | |
| --- | --- |
| **Developer** | Mariam Dolly Mans-Khanu |
| **Live website** | *Coming in Milestone 11 (Deploy & QA)*, e.g. `https://mariams-modest-wear.vercel.app` |
| **GitHub repository** | https://github.com/mariamdollymanskhanu-arch/Mariam's Modest Wear |
| **Status** | In progress: Milestone 3 of 12 completed |

---

## 1. Project Brief

| Item | Details |
| --- | --- |
| **Project name** | Mariam's Modest Wear |
| **Audience** | Hijabis and women who love modest fashion in Freetown and across Sierra Leone, including students, working women, brides and Eid shoppers |
| **Main goal** | Show elegant, affordable modest outfits and make it easy to order through WhatsApp or the contact form |
| **Main sections** | Home, Signature Edit, Collection, Reviews, Contact |
| **Extra sections** | Shop by Occasion, About, How to Order |

---

## 2. Why I Chose This Project

I chose a modest fashion website because it is a real need I see around me. Many hijabis in Sierra Leone want to look stylish and professional at college, at work, at weddings and during Eid, but finding modest outfits that are both **elegant and affordable** is hard. Most small boutiques sell only through WhatsApp statuses and social media, where prices get lost and it is difficult to see the full range.

I wanted to build something I care about, that a real business could actually use, and that shows modest fashion can be classy and confident.

---

## 3. Problems the Website Solves

| Problem | How the website solves it |
| --- | --- |
| Hard to find modest outfits that still look stylish | Outfits are grouped by occasion: Weddings, Eid, Iftar & Islamic events, Work, College and Everyday |
| Prices and products get lost in WhatsApp chats | Every product is shown in one place with a photo and a clear price in NLe |
| Customers are unsure how to order or pay | A clear "How to Order" section explains delivery, pickup, Orange Money, Afrimoney and cash |
| Enquiries get forgotten | Contact form messages are saved in a database (Supabase) |
| New customers can't tell if the shop is trustworthy | Customers can rate products (1–5 stars) and leave honest reviews |
| Most customers shop on their phones | The site is mobile-first and responsive on every screen size |

---

## 4. Who It Is For

- **College hijabis** who want modest, comfortable outfits for lectures
- **Working women** who want to look modest and professional at the office
- **Brides and wedding guests** looking for elegant occasion wear
- **Eid, Iftar and Islamic event shoppers** who need special-occasion outfits
- **Any woman who loves modest fashion**, anywhere in Sierra Leone

---

## 5. Features

- Announcement bar with delivery and payment information
- Clear navigation linking to every section
- Hero section with "Shop the Collection" and "Order on WhatsApp" buttons
- **Signature Edit**: handpicked featured pieces
- **Shop by Occasion**: Weddings, Eid, Iftar, Work, College, Everyday
- **Collection** with category filter buttons *(Milestone 7)*
- **"Order on WhatsApp"** button on each product, with the product name and price already typed *(Milestone 7)*
- **Customer reviews** with 1–5 star ratings, saved to the database *(Milestones 3, 7, 10)*
- **Contact / enquiry form** with validation and a thank-you message *(Milestones 3, 7, 10)*
- Products loaded from a Supabase database, with loading and error messages *(Milestone 10)*
- Floating WhatsApp chat button
- Fully responsive on phone, tablet and desktop *(Milestone 5)*

**Products offered:** abayas, modest dresses, wide-leg trousers, long-sleeved shirts, long tops, co-ord sets, hijabs (jersey, chiffon, modal) and hijab accessories. Prices range from NLe 75 to NLe 1,250.

**Why there is no online checkout:** most customers in Sierra Leone order small boutique items through WhatsApp and pay with Orange Money, Afrimoney or cash. The site supports the way customers actually buy, instead of a card checkout few would use.

---

## 6. Technologies and Tools Used

| Tool | What I used it for |
| --- | --- |
| **HTML5** | Page structure and semantic elements (`header`, `nav`, `main`, `section`, `article`, `footer`) and forms |
| **CSS3** | Colours, fonts, spacing, Flexbox, CSS Grid and media queries for a responsive layout |
| **JavaScript** | Mobile menu, category filters, WhatsApp order links, form validation and database connection |
| **Supabase** | Online database storing products (`services`), contact messages (`messages`) and reviews (`reviews`) |
| **Git & GitHub** | Version control: saving the project history with meaningful commits |
| **Vercel** | Free hosting to publish the website on a public URL |
| **VS Code + Live Server** | Code editor and live preview while building |
| **Google Fonts** | Cormorant Garamond (headings) and Jost (body text) |
| **Unsplash / Pexels** | Free, high-quality fashion photos |
| **Claude (AI assistant)** | Planning, explanations and code suggestions (see AI-Use Note) |

---

## 7. Visual Identity

I chose a warm, elegant palette with **gold as the signature accent**. Gold represents celebration (Eid and weddings) and luxury, while the ivory and cocoa keep the design calm, classy and easy to read.

| Colour | Hex | Where it is used | Why I chose it |
| --- | --- | --- | --- |
| Ivory Silk | `#F7F2EA` | Page background | Soft and warm; lets the clothes stand out |
| Cocoa | `#4A3A32` | Text, buttons, announcement bar, footer | Classic and grounded, like a black abaya but warmer; very readable |
| Soft Gold | `#B08D57` | Small headings, borders, icons, hover effects | Elegance and celebration without being loud |
| Sand | `#EDE4D8` | Cards and section backgrounds | Gently separates sections |

**Fonts:** *Cormorant Garamond* gives headings an elegant, boutique feel. *Jost* keeps body text clean and easy to read on phones.

**Accessibility:** cocoa text on ivory has strong contrast. Gold is only used for large headings and decoration, never for small text.

---

## 8. Project Structure

```
MARIAM'S-MODEST-WEAR/
├── index.html    → page structure and content
├── style.css     → all styling (Milestone 4)
├── script.js     → all JavaScript (Milestone 6)
├── README.md     → this file
└── images/       → product and banner photos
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
| 4 | Add a visual identity | ⏳ Next |
| 5 | Make it responsive | ⬜ |
| 6 | Prepare for JavaScript | ⬜ |
| 7 | Add meaningful interaction | ⬜ |
| 8 | Git and GitHub | ⬜ |
| 9 | AI-rebuilt capstone (RISEN prompt) | ⬜ |
| 10 | Connect to a database (Supabase) | ⬜ |
| 11 | Deploy and QA | ⬜ |
| 12 | Final submission and presentation | ⬜ |

---

## 11. AI-Use Note

I used **Claude** (an AI assistant by Anthropic) as a tutor and pair programmer during this project. It helped me plan the project, explained each web development concept step by step, and suggested code for each milestone.

I typed, tested and adjusted the code myself in VS Code. I chose the brand, products, prices, colours and content, and I can explain every part of the code. Where AI suggestions did not fit my project, I changed them. I did not use AI to write fake customer reviews: all reviews on the site come from real people.

---

## 12. Challenges and Solutions

*(To be completed as I build: one real challenge I faced and how I solved it.)*

---

## 13. Image Credits

Unsplash: Abayas Boutique, Luthfi Ali Qodri, Redd Francisco
Pexels: cottonbro studio
Other product photos were collected from Pinterest for educational purposes only. All rights belong to their original owners.
Logo: original design by Mariam Dolly Mans-Khanu.

## 14. Contact

**Mariam's Modest Wear**
📍 Mongegba Garage, off Grafton, Freetown, Sierra Leone
📞 Phone & WhatsApp: 072 320 584
✉️ mariamdollymanskhanu@gmail.com
🚚 Delivery nationwide · Pickup in Freetown
💳 Orange Money · Afrimoney · Cash

---

© 2026 Mariam Dolly Mans-Khanu. Built as a capstone project for the Ruqayyah Foundation Web Development course.
