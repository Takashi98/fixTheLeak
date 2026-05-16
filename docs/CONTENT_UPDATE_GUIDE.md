# Fix The Leak - Content Update Guide

This guide explains how to update the content, data, and settings for the Fix The Leak website without touching the complex React UI or animations.

## Centralized Data
All of the website's content is centralized inside the `src/data/` folder. You do not need to edit the `.jsx` files to update content.

### How to update Hero copy
1. Open `src/data/siteMeta.js`.
2. Edit `heroEyebrow`, `heroHeadline`, `heroSubheadline`, CTA text, and form text directly.
3. You do not need to touch `Hero.jsx`.

### How to update Services
1. Open `src/data/services.js`.
2. Edit the `services` array. Each object requires:
   - `title`: The service name.
   - `description`: The detailed explanation.
   - `micro`: The micro-result line (e.g., "Built to improve CVR").
   - `icon`: A Lucide React icon component.

### How to add a new Project
1. Open `src/data/projects.js`.
2. Add a new object to the `projects` array following the structure:
```js
  {
    title: "Project Name",
    slug: "project-slug",
    projectType: "Shopify Store", // or React Website, Landing Page, etc.
    category: "Shopify Store",
    industry: "Ecommerce",
    platform: "Shopify", // or MERN, WordPress, Webflow
    metric: "+25%",
    metricLabel: "Revenue",
    problem: "Description of the problem...",
    solution: "What we did to fix it...",
    result: "The final outcome...",
    description: "Short marketing summary.",
    image: "/images/projects/project-1.jpg", // See "How to add screenshots"
    liveUrl: "https://...",
    caseStudyUrl: "https://...",
    status: "Live"
  }
```

### How to add specific platforms (Shopify, MERN/React, Landing Pages)
The UI is fully dynamic. When adding a project to `src/data/projects.js`, simply set the `platform` field to "Shopify", "MERN", "React", or "Custom HTML/CSS/JS". The category pill on the project card will automatically display the `category` you set (e.g. "Landing Page").

### How to add screenshots
1. Place your high-quality screenshot images in the `public/images/projects/` folder (create this folder if it doesn't exist).
2. Set the `image` field in `src/data/projects.js` to point to the image path (e.g., `"/images/projects/saas-redesign.webp"`).
3. **Recommended Image Size:** `1600px x 1200px` (4:3 aspect ratio). WebP format is highly recommended for performance.
4. If you leave `image: null`, the card will seamlessly fallback to the premium fake-browser layout.

### How to update Testimonials
1. Open `src/data/testimonials.js`.
2. Edit the `testimonials` array (name, brand, text).

### How to update FAQs
1. Open `src/data/faqs.js`.
2. Edit the `faqs` array (question, answer).

### How to update Brand Logos
1. Open `src/data/brands.js`.
2. Edit the `brands` array.
3. If you want a text placeholder, set `logo: null` and enter the `name`.
4. If you have an image logo, set `logo: "/images/brands/your-logo.svg"` (create the folder and place your images there). The UI will automatically switch from text to image.

---

## Lead Form

### Hero Form Fields (Simplified)
The hero form is intentionally kept short to reduce friction. It collects only 6 visible fields + a description:

| # | Label | Field Name | Type | Required |
|---|-------|-----------|------|----------|
| 1 | Name | `name` | text | Yes |
| 2 | Work Email | `email` | email | Yes |
| 3 | Mobile Number | `phone` | tel | Yes (Country Selector included) |
| 4 | Website / Reference URL | `url` | text | Optional |
| 5 | What do you need help with? | `projectNeed` | select | Yes |
| 6 | Preferred Platform | `platform` | select | Yes |
| 7 | Tell us about your project | `description` | textarea | Yes |

Website / Reference URL is optional. Users can submit the form without it. A hidden field `source` with value `"Fix The Leak Website"` is automatically appended to every submission.

### Hero Form Webhook Payload
When the hero form is submitted via POST to your webhook, it sends the following `FormData` keys:
- `name`: String (e.g., "Jane Doe")
- `email`: String (e.g., "jane@brand.com")
- `phone`: String (International format, e.g., "+919876543210")
- `url`: String (e.g., "https://example.com" or "")
- `projectNeed`: String (e.g., "Landing Page")
- `platform`: String (e.g., "Shopify")
- `description`: String (User's project description)
- `source`: String (always "Fix The Leak Website")

### Extended Fields (Reserved for Future Use)
The following fields are **commented out** in `Hero.jsx` and ready to be re-enabled in a longer contact form or second-step qualification form:

| # | Label | Field Name | Type | Options |
|---|-------|-----------|------|---------|
| 1 | Current Stage | `currentStage` | select | I have an idea, I already have a website, I need a redesign, I have design/copy ready, I need everything from scratch, I need improvements/fixes only |
| 2 | Main Goal | `mainGoal` | select | Get more leads, Get more sales, Improve website trust, Improve conversion rate, Launch a new website/page, Improve design + user experience, Fix speed/mobile issues |
| 3 | Timeline | `timeline` | select | ASAP, This month, Next 30–60 days, Just exploring |
| 4 | Estimated Project Range | `estimatedProjectRange` | select | Not sure yet, Under ₹25k, ₹25k–₹50k, ₹50k–₹1L, ₹1L–₹2L, ₹2L+ |

To re-enable these fields, find the `Extended Fields` comment block in `Hero.jsx` and uncomment the JSX. Then update this doc and the webhook payload accordingly.

### How to connect the form to n8n (Webhook)
The premium form in the Hero section is fully prepared to send data to a webhook (like n8n or Make).
1. Rename `.env.example` to `.env` in the root directory (next to `package.json`).
2. Add your webhook URL like this:
   `VITE_LEAD_WEBHOOK_URL="https://your-n8n-instance.com/webhook/..."`
3. Restart the development server (`npm run dev`).
4. The form will automatically switch from local "Fake Success" mode to "Fetch POST" mode. It will safely handle success and error states based on the webhook's response.

### How to test the form locally
If you do not have a webhook URL yet:
1. Make sure `VITE_LEAD_WEBHOOK_URL` is empty or the `.env` file does not exist.
2. Fill out the form in your browser and click Submit.
3. The UI will instantly show the success state.
4. Open your browser's Developer Tools (F12) -> Console. You will see a log `Form submitted locally (No webhook):` containing the exact payload object that would have been sent.
