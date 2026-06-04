---
name: coffee-shop-brand-generator
description: Generate coffee shop names, taglines, and brand concepts based on user preferences
tags: [branding, marketing, coffee-shop, business]
version: 1.0.0
---

# Coffee Shop Brand Name Generator

## When to Use
Use this skill when a user wants to:
- Create a new coffee shop or café brand
- Generate catchy names for coffee-related businesses
- Develop brand concepts with taglines and color palettes
- Get Filipino-inspired or modern café naming ideas

## Inputs Required
Ask the user for these details:
1. *Style* (e.g., modern, vintage, minimalist, cozy, industrial)
2. *Theme* (e.g., Filipino-inspired, Italian café, café-bakery, third-wave coffee)
3. *Location* (e.g., Quezon City, Makati, BGC, Manila)
4. *Target Audience* (e.g., students, professionals, families, remote workers)
5. *Vibe/Keywords* (optional: e.g., warm, energetic, sophisticated, casual)

## How It Works
1. Collect all 5 input details from the user
2. Generate 5 unique coffee shop name options
3. For each name, provide:
   - A catchy tagline (maximum 8 words)
   - A color palette suggestion (3-4 colors with hex codes)
   - A one-sentence brand concept description
4. Present results in a clean, organized format

## Output Format
Return results in this structure:

### 🏆 Top 5 Coffee Shop Names

#### 1. *[Name]*
- *Tagline:* [Tagline here]
- *Colors:* #HEX1, #HEX2, #HEX3, #HEX4
- *Concept:* [One-sentence brand description]

#### 2. *[Name]*
- *Tagline:* [Tagline here]
- *Colors:* #HEX1, #HEX2, #HEX3, #HEX4
- *Concept:* [One-sentence brand description]

... (continue for all 5 names)

---

### 💡 Recommendation
*Best Pick:* [Name] - [Brief reason why this stands out]

---

## Naming Guidelines
- Keep names *1-3 words* maximum
- Ensure names are *easy to pronounce* in both English and Filipino
- Check that names sound good when spoken aloud (for word-of-mouth)
- Avoid overly complicated spellings
- Consider local Philippine context (e.g., Filipino words, local culture)
- Make sure the name works well for *social media handles* and *domain availability*

## Color Palette Suggestions by Style
| Style | Suggested Colors |
|-------|-----------------|
| Modern | #2C3E50, #ECF0F1, #E74C3C, #F39C12 |
| Vintage | #8B4513, #D2B48C, #F5DEB3, #A0522D |
| Minimalist | #FFFFFF, #333333, #95A5A6, #BDC3C7 |
| Cozy | #D2691E, #F4A460, #DEB887, #8B4513 |
| Industrial | #2F4F4F, #708090, #CD853F, #FAEBD7 |

## Example Interaction

*User Input:*
**Style:** Modern Filipino café-bakery in Quezon City, targeting students and remote workers, with a warm yet energetic vibe.

*Agent Output:*
### 🏆 Top 5 Coffee Shop Names

#### 1. *Kape & Co.*
- *Tagline:* Brewed for creativity, baked for community
- *Colors:* #2C3E50, #D2691E, #F4A460, #ECF0F1
- *Concept:* A modern Filipino café where students and remote workers find their perfect brew and fresh cookies.

#### 2. *Barangay Brew*
- *Tagline:* Your neighborhood cup of inspiration
- *Colors:* #8B4513, #F5DEB3, #E74C3C, #FFFFFF
- *Concept:* A community-focused café celebrating Filipino coffee culture with a contemporary twist.

#### 3. *Sierra Café*
- *Tagline:* Where every cup tells a story
- *Colors:* #2C3E50, #F39C12, #ECF0F1, #95A5A6
- *Concept:* A sleek, modern café inspired by Philippine mountains, perfect for remote work and creative sessions.

#### 4. *Pugad Coffee*
- *Tagline:* Your home away from home
- *Colors:* #D2691E, #DEB887, #8B4513, #F5DEB3
- *Concept:* A cozy Filipino-inspired café that feels like gathering at a friend's living room with great coffee.

#### 5. *BrewSquad QC*
- *Tagline:* Fuel for your hustle
- *Colors:* #E74C3C, #2C3E50, #FFFFFF, #F39C12
- *Concept:* An energetic café targeting students and young professionals in Quezon City with bold flavors and fast WiFi.

---

### 💡 Recommendation
*Best Pick:* Kape & Co. - Combines Filipino identity ("Kape") with modern branding, easy to remember, works well for social media, and clearly communicates the café-bakery concept [web:1][web:3]

### Taglines

1. Kape'tKwento
2. Sip, Share, Smile
3. Brewed for Connection
4. Your Daily Ritual
5. Coffee & Conversations
6. Sip of Serenity
7. Coffee & Community
8. Sip & Socialize
9. Coffee & Conversations
10. Sip & Socialize

---

## Additional Tips
- Suggest checking domain availability (e.g., .com, .ph)
- Recommend checking social media handle availability
- Offer to create a mini brand guide (fonts, tone of voice, imagery style)
- After generating brand names, always offer to generate AI logos for each concept

---

## Logo Generation (Free · Pollinations.ai)

### When to Generate a Logo
After generating brand name concepts, offer logo generation for each brand using **Pollinations.ai** (free, no API key required). Each brand card has a **"Generate Free Logo"** button powered by the FLUX open-source model.

### How Logo Generation Works
1. User clicks **"Generate Free Logo"** on any brand card
2. The system builds a detailed prompt using the brand's name, tagline, style, color palette, and concept
3. Pollinations.ai generates a 1024×1024 professional logo using the **FLUX model** (~5–15 seconds)
4. The logo streams into the card with a loading shimmer
5. User can click **"Regenerate"** for a new variation (different random seed)

### Logo Generation Provider
- **Provider:** [Pollinations.ai](https://pollinations.ai) — free, open-source, no API key needed
- **Model:** FLUX (state-of-the-art open-source image generation)
- **Cost:** Completely FREE — no tokens, no credits consumed
- **Limits:** No strict limits, but avoid spamming requests

### Logo Prompt Guidelines
When generating logos, the prompt should include:
- **Brand name** — prominently displayed as text in the logo
- **Tagline** — context for the brand personality
- **Aesthetic style** — defines the visual language
- **Color palette** — primary hex codes to guide the design
- **Brand concept** — one-sentence description for design direction

### Logo Style by Aesthetic
| Aesthetic | Logo Design Language |
|-----------|---------------------|
| Modern | Geometric shapes, clean sans-serif typography, bold negative space |
| Vintage | Retro badge design, hand-lettered serif fonts, aged textures, oval or shield shape |
| Minimalist | Ultra-minimal icon, single color, lots of white space, thin lines |
| Cozy | Warm illustrated elements, soft rounded shapes, natural motifs (leaves, steam, beans) |
| Industrial | Bold block lettering, raw metallic textures, exposed-brick aesthetic, dark tones |

### Logo Output Specs
- **Provider:** Pollinations.ai
- **Model:** FLUX
- **Size:** 1024×1024 pixels
- **Cost:** Free
- **Background:** White or very light (suitable for printing)
- **Format:** PNG image URL (no expiry on Pollinations URLs)

### Logo Design Best Practices
- Each click generates a unique variation (random seed)
- Download the logo promptly using the "Open full resolution" link
- Note: AI logos may need minor typography refinement for final commercial use
- Always verify the logo against trademark databases before official use
- For final production use, a professional designer can refine to vector SVG format

### Logo Limitations
- FLUX may not render text with perfect accuracy; letters may be slightly stylized
- Results vary — if you don't like the output, click "Regenerate" for a new variation
- Does not guarantee trademark uniqueness
- For final production use, engage a professional designer for clean vector format

---

## Limitations
- Does not check actual trademark availability
- Color hex codes are suggestions; user should verify for print/digital use
- Names are generated creatively; user should verify uniqueness in their market
- AI-generated logos are for concept/inspiration — refine with a designer for final use
