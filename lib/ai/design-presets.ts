// ─── Design presets — 19 industries, 2-3 visual variants each ─────────────────
// Selected by scoring keywords against siteType + user message.
// Each variant has a distinct hero layout, palette, and typography.

type DesignVariant = {
  id:       string
  keywords: string[]
  preset:   string
}

const DESIGN_VARIANTS: Record<string, DesignVariant[]> = {

  // ╔══════════════════════════════════════════════════════════════════════════╗
  // ║  FOOD & HOSPITALITY                                                     ║
  // ╚══════════════════════════════════════════════════════════════════════════╝

  food_fine: [
    {
      id: 'michelin',
      keywords: ['luxe', 'luxueux', 'gastronomique', 'gastronomie', 'étoilé', 'étoile', 'fine dining', 'haut de gamme', 'prestige', 'michelin', 'bistronomie', 'chef', 'étoilée', 'luxury', 'upscale', 'gourmet', 'tasting menu', 'high-end'],
      preset: `
DESIGN SYSTEM — Fine Dining Restaurant (Michelin) :
• Background: #0a0800 (deep night brown) — never cold black
• Accent: #c9a84c (warm gold) on buttons, decorative lines, featured headings
• Secondary: #8B5E3C (rich brown)
• Surfaces: bg-[#151008] border border-[#c9a84c]/20
• Text: text-[#f5e6c8] headings, text-[#a89070] body
• Type: Playfair Display italic for hero headings and dish names, Inter for body
• Hero: SPLIT 50/50 — text left, full-bleed image right (md:grid-cols-2 min-h-screen)
• Nav: centered logo, thin letter-spacing-widest links, "Reserve" CTA in gold
• Photos: https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&h=1080&fit=crop | https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&h=600&fit=crop`,
    },
    {
      id: 'brasserie',
      keywords: ['brasserie', 'moderne', 'contemporain', 'trendy', 'branché', 'bar', 'cocktail', 'brunch', 'wine bar', 'cave', 'tapas', 'mezze', 'modern', 'contemporary', 'gastropub'],
      preset: `
DESIGN SYSTEM — Modern Brasserie :
• Background: #0f1a14 (very dark forest green) — botanical, contemporary vibe
• Accent: #10b981 (emerald) — buttons, prices, badges, underlines
• Secondary: #d1fae5 (light green) for highlights
• Surfaces: bg-[#0a120d] border border-emerald-900/50 rounded-2xl
• Text: text-white headings, text-emerald-100 body
• Type: Inter 900 uppercase for the hero (NOT Playfair), Playfair for dish names
• Hero: BOLD TYPOGRAPHIC — dark green background, giant text-7xl uppercase heading, heavily faded background image (opacity-10)
• Nav: transparent background → backdrop-blur on scroll, logo left, emerald links
• Photos: https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&h=1080&fit=crop | https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1551218808-94e220e084d2?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1544145945-f90425340c7e?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1572116469696-31de0f17cc34?w=800&h=600&fit=crop`,
    },
    {
      id: 'bistro',
      keywords: ['bistro', 'bistrot', 'traditionnel', 'familial', 'trattoria', 'italien', 'pizza', 'cantine', 'terrasse', 'quartier', 'convivial', 'chaleureux', 'authentique', 'maison', 'traditional', 'family', 'italian', 'neighborhood', 'cozy', 'authentic', 'diner', 'patio'],
      preset: `
DESIGN SYSTEM — Authentic Bistro (LIGHT mode) :
• Background: #fdf6ed (warm cream) — never dark
• Accent: #c2410c (terracotta/rust) — CTA, prices, badges
• Secondary: #92400e (caramel brown)
• Surfaces: bg-white border border-orange-100 rounded-2xl shadow-sm
• Text: text-stone-900 headings, text-stone-600 body
• Type: Playfair Display 700 for section headings, Inter for descriptions
• Hero: EDITORIAL — heading across 2 columns, large offset image with shadow, not full-screen
• Nav: white background border-b, logo with icon, understated links, terracotta red CTA
• Photos: https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1920&h=1080&fit=crop | https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=800&h=600&fit=crop`,
    },
    {
      id: 'street',
      keywords: ['street food', 'burger', 'ramen', 'tacos', 'fast', 'livraison', 'delivery', 'sushi', 'kebab', 'food truck', 'snack', 'rapide', 'poke', 'bowl', 'takeout', 'hot dog', 'bbq', 'wings'],
      preset: `
DESIGN SYSTEM — Street Food / Fast-Casual :
• Background: #111111 (near-pure black)
• Accent: #f59e0b (bright yellow/amber) — very present, almost aggressive
• Secondary: #ef4444 (red) for urgency and "new" badges
• Surfaces: bg-[#1a1a1a] border-0 rounded-xl (no subtle borders — strong contrast)
• Text: text-white headings, text-gray-400 body, prices in text-[#f59e0b] font-black
• Type: Inter 900 UPPERCASE EVERYWHERE, letter-spacing-wider, never Playfair
• Hero: GIANT TYPOGRAPHIC — black background, text-8xl md:text-[10rem] heading that overflows, short subheading, yellow CTA
• Nav: #111 background, typographic logo, "Order Now" link as a yellow button
• Photos: https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1559847844-5315695dadae?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=800&h=600&fit=crop`,
    },
  ],

  bakery: [
    {
      id: 'artisan-dark',
      keywords: ['artisan', 'artisanal', 'traditionnel', 'four', 'levain', 'bio', 'maison', 'fait maison', 'authentique', 'campagne', 'sourdough', 'wood-fired', 'organic', 'homemade', 'handcrafted', 'traditional'],
      preset: `
DESIGN SYSTEM — Artisan Bakery (dark & warm, wood-fired oven) :
• Background: #120900 (night brown, like toasted flour)
• Accent: #d4a853 (butter gold) — CTA, prices, badges
• Secondary: #8B4513 (bread brown)
• Surfaces: bg-[#1e1008]/80 border border-[#d4a853]/20 rounded-3xl
• Text: text-[#f9efd7] headings, text-[#c4a882] body
• Type: Playfair Display italic for headings and product names, Inter for descriptions
• Hero: FULL-SCREEN IMAGE h-screen, gradient overlay from-[#120900]/80, centered text with a "today's hours" badge
• Nav: bg-[#120900]/95 backdrop-blur, Playfair logo with a wheat icon, gold "Order" CTA

AVAILABLE PHOTOS — match EXACTLY the right photo to the right product:
Hero/background: https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1920&h=1080&fit=crop
Baguette: https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=800&h=800&fit=crop | https://images.unsplash.com/photo-1600369671236-e74521d4b6ad?w=800&h=800&fit=crop
Croissant: https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=800&h=800&fit=crop | https://images.unsplash.com/photo-1587241321921-91a834d6d191?w=800&h=800&fit=crop
Pain au chocolat: https://images.unsplash.com/photo-1586444248902-2f64eddc13df?w=800&h=800&fit=crop | https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=800&h=800&fit=crop
Sourdough loaf: https://images.unsplash.com/photo-1568254183919-78a4f43a2877?w=800&h=800&fit=crop | https://images.unsplash.com/photo-1574085733277-851d9d856a3a?w=800&h=800&fit=crop
Chocolate éclair: https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?w=800&h=800&fit=crop | https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=800&h=800&fit=crop
Macaron: https://images.unsplash.com/photo-1558326567-98ae2405596b?w=800&h=800&fit=crop | https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=800&h=800&fit=crop
Opera/chocolate cake: https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&h=800&fit=crop
Mille-feuille: https://images.unsplash.com/photo-1551024601-bec78aea704b?w=800&h=800&fit=crop
Lemon meringue tart: https://images.unsplash.com/photo-1519915028121-7d3463d5b1ff?w=800&h=800&fit=crop
Strawberry/raspberry tart: https://images.unsplash.com/photo-1488477304112-4944851de03d?w=800&h=800&fit=crop
Brioche: https://images.unsplash.com/photo-1612240498936-65f5101365d2?w=800&h=800&fit=crop
Ham & butter sandwich: https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=800&h=800&fit=crop
Espresso: https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&h=800&fit=crop
⚠️ STRICT RULE: the photo must MATCH the product. Éclair → éclair photo. Macaron → macaron photo. Never substitute.

BAKERY PRODUCTS — choose a VARIED selection from these (don't include all of them):
Breads: Classic Baguette $4.00 | Sourdough Loaf $9.00 | Country Loaf $8.00 | Rosemary Focaccia $7.00
Pastries: Butter Croissant $4.25 | Pain au Chocolat $4.75 | Brioche Loaf $10.00 | Apple Turnover $5.00 | Cinnamon Roll $5.25
Desserts: Chocolate Éclair $6.50 | Lemon Meringue Tart $7.00 | Opera Cake $8.50 | Mille-Feuille $7.50 | Macarons (box of 3) $7.50 | Raspberry Tart $7.00
Savory: Ham & Butter Baguette Sandwich $11.00 | Quiche Lorraine $8.50

SECTIONS — in this order:
1. NavSection
2. HeroSection — full-screen photo of golden bread or the bakehouse, Playfair italic heading, "today's hours" badge
3. FeaturedProductsSection — select 6 VARIED products (not just baguette/croissant), each with its real Unsplash photo
4. OurStorySection — split: the baker's story + a photo of the bakehouse or baker
5. HoursLocationSection — hours table + address + Maps
6. ReviewsSection — 3 realistic Google-style reviews
7. FooterSection`,
    },
    {
      id: 'patisserie-light',
      keywords: ['pâtisserie', 'pâtissier', 'gâteau', 'cake', 'wedding', 'mariage', 'anniversaire', 'macaron', 'élégant', 'luxe', 'Paris', 'chocolat', 'pastry shop', 'patisserie', 'birthday', 'elegant', 'chocolate', 'french pastry'],
      preset: `
DESIGN SYSTEM — Parisian-Style Pâtisserie (LIGHT mode, luxurious) :
• Background: #fdf9f6 (off-white, cream paper)
• Accent: #b45309 (dark amber/caramel) — elegant, not flashy
• Secondary: #fde68a (golden cream) for product card backgrounds
• Surfaces: bg-white border border-amber-100 rounded-3xl shadow-md
• Text: text-stone-900 headings, text-stone-600 body
• Type: large Playfair Display italic (text-6xl+) for the name/hero, light Inter for descriptions
• Hero: LIGHT SPLIT — left: Playfair italic heading + elegant subheading + CTA, right: signature cake photo on a cream background
• Nav: white background, Inter 500 letter-spacing-wide links, no colored background

AVAILABLE PHOTOS — match EXACTLY the right photo to the right product:
Hero/background: https://images.unsplash.com/photo-1587314168485-3236d6710814?w=1920&h=1080&fit=crop
Opera (chocolate/coffee layer cake): https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&h=800&fit=crop | https://images.unsplash.com/photo-1571115177098-24ec42ed204d?w=800&h=800&fit=crop
Mille-feuille: https://images.unsplash.com/photo-1551024601-bec78aea704b?w=800&h=800&fit=crop | https://images.unsplash.com/photo-1612203985729-70726954388c?w=800&h=800&fit=crop
Macaron (colorful): https://images.unsplash.com/photo-1558326567-98ae2405596b?w=800&h=800&fit=crop | https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=800&h=800&fit=crop
Chocolate éclair: https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?w=800&h=800&fit=crop | https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=800&h=800&fit=crop
Lemon meringue tart: https://images.unsplash.com/photo-1519915028121-7d3463d5b1ff?w=800&h=800&fit=crop | https://images.unsplash.com/photo-1464305795204-6f5bbfc7fb81?w=800&h=800&fit=crop
Raspberry/strawberry tart: https://images.unsplash.com/photo-1488477304112-4944851de03d?w=800&h=800&fit=crop | https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=800&h=800&fit=crop
Almond financier: https://images.unsplash.com/photo-1603532648955-039310d9ed75?w=800&h=800&fit=crop
Croissant: https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=800&h=800&fit=crop
⚠️ STRICT RULE: the photo must MATCH the product. Éclair → éclair photo. Macaron → macaron photo. Never substitute.

PASTRY PRODUCTS — a luxurious, varied selection:
Showpieces: Opera Cake $8.50 | Mille-Feuille $7.50 | Saint-Honoré $9.50 | Paris-Brest $8.00
Small treats: Macarons (box of 3) $7.50 | Chocolate Éclair $6.50 | Almond Financier $3.75 | Religieuse $6.00
Tarts: Lemon Meringue Tart $7.00 | Raspberry Tart $7.00 | Tarte Tatin $7.50
Special orders: Birthday cakes (made to order) | Wedding cakes (custom quote)

SECTIONS — in this order:
1. NavSection — fine, elegant logo + links (Creations, Orders, About) + "Order" CTA
2. HeroSection — elegant split, a UNIQUE poetic headline (not "The art of pastry"), signature cake photo
3. CollectionSection — 3x2 grid of current creations with beautiful Unsplash photos, poetic names, prices
4. CraftSection — 3 values (local ingredients, handmade, recipes passed down)
5. SpecialOrdersSection — birthdays, weddings, events — contact form
6. HoursLocationSection
7. FooterSection`,
    },
    {
      id: 'boulangerie-moderne',
      keywords: ['boulangerie', 'boulanger', 'pain', 'viennoiserie', 'croissant', 'café', 'quartier', 'local', 'petit-déjeuner', 'déjeuner', 'snack', 'bakery', 'bread', 'coffee', 'neighborhood', 'breakfast', 'lunch', 'cafe'],
      preset: `
DESIGN SYSTEM — Neighborhood Bakery (LIGHT mode, warm, contemporary) :
• Background: #fffbf5 (warm white, like wrapping paper)
• Accent: #c2410c (brick orange/terracotta) — CTA, price badges, underlines
• Secondary: #92400e (dark caramel) for secondary headings
• Surfaces: bg-white border border-orange-100 rounded-2xl shadow-sm
• Text: text-stone-900 headings, text-stone-600 body, text-orange-700 prices
• Type: Playfair Display 700 for section headings, Inter 400/500 for everything else
• Hero: SPLIT 50/50 — left: UNIQUE, personal headline + "Open today until X pm" badge + CTA, right: large mouth-watering photo
• Nav: white background border-b border-orange-100, logo with a bread emoji or icon, understated links, "Find Us" CTA

AVAILABLE PHOTOS — match EXACTLY the right photo to the right product, use each photo ONLY ONCE:
Wide hero: https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1920&h=1080&fit=crop
Baguette: https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=800&h=800&fit=crop
Croissant: https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=800&h=800&fit=crop | https://images.unsplash.com/photo-1608198093002-ad4e005484ec?w=800&h=800&fit=crop
Pain au chocolat: https://images.unsplash.com/photo-1586444248902-2f64eddc13df?w=800&h=800&fit=crop
Sourdough loaf: https://images.unsplash.com/photo-1568254183919-78a4f43a2877?w=800&h=800&fit=crop
Brioche: https://images.unsplash.com/photo-1612240498936-65f5101365d2?w=800&h=800&fit=crop
Apple turnover: https://images.unsplash.com/photo-1621743478914-cc8a86d7e7b5?w=800&h=800&fit=crop
Raisin swirl: https://images.unsplash.com/photo-1583338917451-face2751d8d5?w=800&h=800&fit=crop
Lemon meringue tart: https://images.unsplash.com/photo-1519915028121-7d3463d5b1ff?w=800&h=800&fit=crop
Strawberry/raspberry tart: https://images.unsplash.com/photo-1488477304112-4944851de03d?w=800&h=800&fit=crop
Macaron: https://images.unsplash.com/photo-1558326567-98ae2405596b?w=800&h=800&fit=crop
Chocolate éclair: https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?w=800&h=800&fit=crop
Ham & butter sandwich: https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=800&h=800&fit=crop
Espresso: https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&h=800&fit=crop
⚠️ STRICT RULE: the photo must MATCH the product. Éclair → éclair photo. Macaron → macarons. Never substitute.

PRODUCTS — select 6-8 VARIED products from:
Breads: Classic Baguette $4.00 | Sourdough Loaf $9.00 | Rye Loaf $8.00
Pastries: Butter Croissant $4.25 | Pain au Chocolat $4.75 | House Brioche $10.00 | Apple Turnover $5.00 | Raisin Swirl $4.75
Desserts: Lemon Meringue Tart $7.00 | Macarons (box of 3) $7.50 | Éclair $6.50
Savory: Ham & Butter Baguette Sandwich $11.00 | Quiche Lorraine $8.50

CRITICAL RULE: The HeroSection headline must be UNIQUE and original — NEVER "Your neighborhood bakery" or "Made with love, every morning". Invent a different, authentic hook for every site.

SECTIONS — in this order:
1. NavSection
2. HeroSection — UNIQUE catchy headline, today's hours badge, CTA, large photo
3. ProductsSection — 2×3 or 3×2 grid, 6 VARIED products with their real Unsplash photos
4. OurStorySection — an invented, warm story + 3 values (not always the same ones)
5. HoursAndLocationSection — hours table + address + Maps embed
6. ReviewsSection — 3 varied, credible reviews
7. FooterSection`,
    },
  ],

  saas: [
    {
      id: 'startup',
      keywords: ['startup', 'growth', 'users', 'viral', 'app', 'mobile', 'traction', 'scale', 'product', 'no-code', 'automation'],
      preset: `
DESIGN SYSTEM — SaaS Startup (dark indigo/violet) :
• Background: #060818 (deep midnight blue)
• Accent: #6366f1 → #8b5cf6 (indigo→violet) — gradients on CTAs and headings
• Secondary: #06b6d4 (cyan) for highlights
• Surfaces: bg-white/5 border border-white/10 backdrop-blur-sm rounded-2xl
• Text: text-white headings, text-slate-400 body
• Type: Inter 800 for the hero (NOT Playfair), badges rounded-full bg-indigo-500/20 text-indigo-300
• Hero: CENTERED with a "✦ New" badge above the heading, indigo→pink gradient heading, app mockup below
• Photos: https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=800&fit=crop | https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=600&fit=crop`,
    },
    {
      id: 'developer',
      keywords: ['api', 'developer', 'sdk', 'cli', 'code', 'devops', 'analytics', 'data', 'logs', 'monitoring', 'infrastructure', 'cloud', 'open source', 'terminal', 'git'],
      preset: `
DESIGN SYSTEM — Developer Tool / API (dark terminal) :
• Background: #000000 (pure black — like a terminal)
• Accent: #22c55e (terminal green) — primary CTA, highlights, inline code
• Secondary: #f59e0b (amber/warning) for beta badges, alerts
• Surfaces: bg-[#0d0d0d] border border-white/10 — or bg-[#111] for "terminal windows"
• Text: text-white Inter 900 headings, text-gray-400 body, code in font-mono text-green-400
• Type: Inter only, with font-mono for anything that looks like code
• Hero: SPLIT — left: bold heading + description + CTA; right: "terminal window" with animated code (bg-black rounded-xl border border-white/20)
• Nav: black background, monospaced logo, prominent "Docs" and "GitHub" links
• Photos: https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=600&fit=crop`,
    },
    {
      id: 'enterprise',
      keywords: ['enterprise', 'b2b', 'platform', 'crm', 'erp', 'hr', 'finance', 'compliance', 'workflow', 'corporate', 'business', 'solution', 'management'],
      preset: `
DESIGN SYSTEM — Enterprise / B2B SaaS (LIGHT mode) :
• Background: #ffffff (pure white, clarity and trust)
• Accent: #2563eb (enterprise blue) — all CTAs and links
• Secondary: #059669 (success green) for positive metrics
• Surfaces: bg-gray-50 border border-gray-200 rounded-xl shadow-sm
• Text: text-gray-900 Inter 700 headings, text-gray-600 body
• Type: Inter only — clarity above all, nothing fancy
• Hero: SPLIT 50/50 — text left with benefit bullet points, dashboard screenshot right with shadow
• Nav: white background border-b, blue logo, "Request a Demo" blue button, "Log In" outline
• Photos: https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=800&fit=crop | https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop`,
    },
  ],

  portfolio: [
    {
      id: 'dark-minimal',
      keywords: ['minimal', 'minimaliste', 'épuré', 'photographer', 'photographe', 'designer', 'graphiste', 'graphic designer', 'clean'],
      preset: `
DESIGN SYSTEM — Minimalist Portfolio (radical black/white) :
• Background: #080808 (pure black)
• Accent: #ffffff — massive typography (text-7xl+), no color
• Secondary: #444444 (medium gray)
• Surfaces: border border-white/10, hover:border-white/30 transition
• Text: text-white extra-bold headings, text-gray-500 body
• Type: Playfair Display 900 for the name, Inter 900 for sections
• Hero: TYPOGRAPHIC — name in text-8xl, title below the name in text-gray-500, scroll indicator
• Project grid: dark overlay on hover with title + category in white
• Photos: https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop | https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=600&fit=crop`,
    },
    {
      id: 'editorial',
      keywords: ['fashion', 'mode', 'art', 'illustration', 'editorial', 'magazine', 'brand', 'branding', 'direction artistique', 'artistique', 'créatif', 'art direction', 'creative'],
      preset: `
DESIGN SYSTEM — Editorial Portfolio (cream background, strong typography) :
• Background: #f5f0e8 (warm cream, editorial paper)
• Accent: #000000 (total black) — every key element is black on cream
• Secondary: #c2410c (terracotta) for section numbers and accents
• Surfaces: bg-white border-0 shadow-none — play with white space
• Text: text-black ultra-bold Playfair Display 900 headings, text-stone-600 body
• Type: Playfair Display 900 for large headings, Inter 400 for body — dramatic contrast
• Hero: EDITORIAL — heading over 2 asymmetric columns, full-bleed image on the right that bleeds off the edge, section numbers in terracotta red
• Nav: cream background, Inter 500 uppercase spacing-widest links, minimalist
• Photos: https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1523413555158-571e78758416?w=800&h=600&fit=crop`,
    },
    {
      id: 'vibrant',
      keywords: ['motion', '3d', 'animation', 'colorful', 'vibrant', 'neon', 'digital', 'creative technologist', 'ui', 'ux', 'développeur'],
      preset: `
DESIGN SYSTEM — Vibrant / Creative-Digital Portfolio :
• Background: #0d0d0d (near-pure black)
• Accent: rotating gradient — from-fuchsia-500 via-violet-500 to-cyan-400 (applied to the main heading)
• Secondary: #f0abfc (pale pink) for tags and badges
• Surfaces: bg-white/5 border border-white/10 rounded-2xl backdrop-blur — glassmorphism effect
• Text: text-white headings, text-gray-400 body
• Type: Inter 900 with gradient text-transparent bg-clip-text for the name, Inter 400 body
• Hero: BENTO — asymmetric 3×2 grid, one large card = name + title, other cards = projects with hover effects
• Nav: transparent → blur on scroll, white links, animated colored dot before the CTA
• Photos: https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&h=600&fit=crop`,
    },
  ],

  shop: [
    {
      id: 'clean-light',
      keywords: ['mode', 'fashion', 'vêtement', 'accessoire', 'boutique', 'shop', 'store', 'clothing', 'apparel', 'accessories'],
      preset: `
DESIGN SYSTEM — Fashion E-commerce (light, clean) :
• Background: #ffffff (pure white)
• Accent: #111827 (black) — buttons, prices
• Secondary: #dc2626 (red) for "sale" and "new" badges
• Surfaces: bg-gray-50 border border-gray-200 shadow-sm rounded-lg
• Text: text-gray-900 Inter 700 headings, text-gray-600 descriptions
• Type: Inter — total clarity, products come first
• Hero: SPLIT — model/lifestyle on the left, hook + CTA on the right
• Photos: https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920&h=1080&fit=crop | https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=600&fit=crop | https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=600&fit=crop | https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop`,
    },
    {
      id: 'luxury-dark',
      keywords: ['luxe', 'premium', 'bijoux', 'jewelry', 'montre', 'watch', 'maroquinerie', 'cuir', 'exclusif', 'haut de gamme', 'luxury', 'leather', 'exclusive', 'high-end'],
      preset: `
DESIGN SYSTEM — Luxury Boutique (dark, premium minimalism) :
• Background: #0a0a0a (deep black)
• Accent: #d4af70 (pale gold) — never loud, always elegant
• Secondary: #ffffff (white) for important headings
• Surfaces: bg-[#141414] border border-white/10 — radical minimalism
• Text: text-white Playfair Display 300 headings (light = luxury), text-gray-400 Inter 300 body
• Type: Playfair Display in a LIGHT weight (300-400) for the hero — luxury doesn't shout
• Hero: MINIMAL CENTERED — black background, gold logo, Playfair 300 text-5xl heading in white, gray subheading, white outline CTA
• Photos: https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&h=800&fit=crop | https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1549572082-8b9e2d9e7e34?w=800&h=600&fit=crop`,
    },
  ],

  business: [
    {
      id: 'dark-navy',
      keywords: ['consulting', 'conseil', 'finance', 'fintech', 'investissement', 'audit', 'stratégie', 'gestion', 'corporate', 'investment', 'strategy', 'advisory'],
      preset: `
DESIGN SYSTEM — Business / Finance (professional dark navy) :
• Background: #0a0f1e (very dark navy)
• Accent: #3b82f6 (blue) → #2563eb on hover
• Secondary: #10b981 (green) for positive stats
• Surfaces: bg-white/5 border border-blue-900/50 rounded-xl
• Text: text-white Inter 800 headings, text-blue-100 body, key figures text-5xl font-black text-blue-400
• Type: Inter only — authority and clarity
• Hero: SPLIT — text + key figures on the left, stylized dashboard/chart on the right
• Photos: https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&h=1080&fit=crop | https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop`,
    },
    {
      id: 'white-editorial',
      keywords: ['avocat', 'notaire', 'médecin', 'dentiste', 'clinique', 'cabinet', 'kiné', 'ostéo', 'expert-comptable', 'comptable', 'juridique', 'droit', 'santé', 'lawyer', 'attorney', 'doctor', 'dentist', 'accountant', 'cpa', 'physical therapist', 'chiropractor'],
      preset: `
DESIGN SYSTEM — Professional Practice (white, austere, trustworthy) :
• Background: #ffffff (total white — institutional trust)
• Accent: #1e3a5f (dark navy blue) — serious, never playful
• Secondary: #64748b (slate gray) for secondary elements
• Surfaces: bg-slate-50 border border-slate-200 rounded-lg shadow-sm
• Text: text-slate-900 Inter 700 headings, text-slate-600 body
• Type: Inter only — always sober and readable
• Hero: simple EDITORIAL — no full-screen image. Heading on the left, professional photo on the right (rounded), white background
• Nav: white background border-b border-slate-200, discreet logo, "Book an Appointment" navy button
• Photos: https://images.unsplash.com/photo-1521791136064-7986c2920216?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop | https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&h=1080&fit=crop`,
    },
    {
      id: 'bold-agency',
      keywords: ['agence', 'marketing', 'communication', 'publicité', 'branding', 'créatif', 'digital', 'media', 'production', 'studio', 'agency', 'advertising', 'creative'],
      preset: `
DESIGN SYSTEM — Agency / Creative Studio (black, assertive, full of character) :
• Background: #0c0c0c (near-pure black)
• Accent: #f97316 (burnt orange) — powerful and memorable
• Secondary: #ffffff for big hero headings
• Surfaces: bg-[#141414] border-0 (edges = spacing, not lines)
• Text: text-white Inter 900 headings, text-gray-400 body
• Type: Inter 900 UPPERCASE for section titles, Playfair for client quotes
• Hero: GIANT TYPOGRAPHIC — text-7xl md:text-9xl heading spanning the full width, keyword in orange, black background
• Nav: black background, white typographic logo, orange CTA
• Photos: https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&h=600&fit=crop`,
    },
  ],

  // ╔══════════════════════════════════════════════════════════════════════════╗
  // ║  FINANCE & INSURANCE                                                    ║
  // ╚══════════════════════════════════════════════════════════════════════════╝

  finance: [
    {
      id: 'fintech-dark',
      keywords: ['fintech', 'néo-banque', 'paiement', 'crypto', 'blockchain', 'trading', 'investissement', 'bourse', 'epargne', 'épargne', 'retraite', 'bilan', 'patrimoine', 'actif', 'neobank', 'payments', 'investing', 'stocks', 'savings', 'retirement', 'wealth'],
      preset: `
DESIGN SYSTEM — Fintech / Trading (dark premium) :
• Hero: BENTO GRID — large heading card + metric cards around it (returns, AUM, clients)
• Background: #030f0a · Accent: #10b981 (emerald) · Secondary: #6ee7b7
• Surfaces: bg-white/5 border border-emerald-900/50 rounded-2xl backdrop-blur
• Text: text-white Inter 800 headings, text-emerald-100 body, figures text-emerald-400 font-black text-5xl
• Type: Inter only — imposing numbers, no Playfair
• Nav: #030f0a background, typographic logo, emerald "Get Started" CTA
• Photos: https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1920&h=1080&fit=crop | https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&h=800&fit=crop | https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1559526324-593bc073d938?w=800&h=600&fit=crop`,
    },
    {
      id: 'bank-trust',
      keywords: ['banque', 'assurance', 'crédit', 'prêt', 'hypothèque', 'mutuelle', 'courtier', 'conseil financier', 'gestion de patrimoine', 'fortune', 'family office', 'bank', 'insurance', 'loan', 'mortgage', 'broker', 'financial advisor', 'wealth management', 'credit union'],
      preset: `
DESIGN SYSTEM — Bank / Insurance (dark navy, institutional trust) :
• Hero: SPLIT 50/50 — hook + key figures on the left, institutional image on the right
• Background: #0a0f1e (deep navy) · Accent: #3b82f6 · Secondary: #10b981
• Surfaces: bg-white/5 border border-blue-900/50 rounded-xl
• Text: text-white Inter 800 headings, text-blue-100 body, stats text-5xl font-black text-blue-400
• Nav: navy background, sober logo, "Book a Consultation" blue button
• Photos: https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&h=1080&fit=crop | https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1521791136064-7986c2920216?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1579621970795-87facc2f976d?w=800&h=600&fit=crop`,
    },
    {
      id: 'accounting-light',
      keywords: ['comptable', 'expert-comptable', 'audit', 'commissaire', 'bilan', 'fiscalité', 'TVA', 'RSE', 'conformité', 'cabinet comptable', 'accounting', 'accountant', 'cpa', 'bookkeeping', 'tax', 'payroll'],
      preset: `
DESIGN SYSTEM — Accounting / Audit Firm (light, rigorous) :
• Hero: EDITORIAL — sober heading on the left, team photo on the right, white background
• Background: #ffffff · Accent: #1e40af (navy blue) · Secondary: #64748b
• Surfaces: bg-slate-50 border border-slate-200 rounded-lg shadow-sm
• Text: text-slate-900 Inter 700 headings, text-slate-600 body
• Type: Inter only — rigor and readability above all
• Nav: white background border-b, blue logo, "Contact Us" outline
• Photos: https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=1920&h=1080&fit=crop | https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1568992688065-536aad8a12f6?w=800&h=600&fit=crop`,
    },
  ],

  // ╔══════════════════════════════════════════════════════════════════════════╗
  // ║  LEGAL                                                                   ║
  // ╚══════════════════════════════════════════════════════════════════════════╝

  legal: [
    {
      id: 'law-dark',
      keywords: ['avocat', 'cabinet d\'avocats', 'barreau', 'droit', 'litige', 'contentieux', 'pénal', 'défense', 'procès', 'tribunal', 'lawyer', 'attorney', 'law firm', 'litigation', 'criminal', 'trial', 'court'],
      preset: `
DESIGN SYSTEM — Law Firm (dark, authority) :
• Hero: TYPO-GIANT — near-pure black background, firm name in white text-7xl Playfair Display, gray Inter 400 subheading, "Free Consultation" CTA
• Background: #0d0d0d · Accent: #d4af70 (understated gold) · Secondary: #ffffff
• Surfaces: bg-[#141414] border border-white/10 rounded-xl
• Text: text-white Playfair Display 700 headings, text-gray-400 Inter body
• Type: Playfair Display for headings (classic authority), Inter 400 body
• Nav: #0d0d0d background, gold logo, spaced-out links, gold outline "Schedule a Consultation" CTA
• Photos: https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=1920&h=1080&fit=crop | https://images.unsplash.com/photo-1568992688065-536aad8a12f6?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=800&h=600&fit=crop`,
    },
    {
      id: 'notary-light',
      keywords: ['notaire', 'étude notariale', 'acte', 'succession', 'testament', 'donation', 'immobilier', 'juridique', 'conseil juridique', 'conformité', 'notary', 'estate planning', 'wills', 'trusts', 'probate', 'legal advice'],
      preset: `
DESIGN SYSTEM — Estate Planning / Legal Advisory (light, sober) :
• Hero: SPLIT — sober text + practice areas on the left, office/team photo on the right
• Background: #fafaf9 · Accent: #44403c (stone brown-gray) · Secondary: #78716c
• Surfaces: bg-white border border-stone-200 rounded-lg shadow-sm
• Text: text-stone-900 Playfair Display 600 headings, text-stone-600 Inter body
• Nav: white background border-b border-stone-200, Playfair logo, stone "Book an Appointment" button
• Photos: https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=1920&h=1080&fit=crop | https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&h=600&fit=crop`,
    },
  ],

  // ╔══════════════════════════════════════════════════════════════════════════╗
  // ║  MEDICAL                                                                 ║
  // ╚══════════════════════════════════════════════════════════════════════════╝

  medical: [
    {
      id: 'clinic-light',
      keywords: ['clinique', 'hôpital', 'médecin', 'généraliste', 'spécialiste', 'cabinet médical', 'ordonnance', 'consultation', 'urgences', 'centre de santé', 'maison de santé', 'clinic', 'hospital', 'doctor', 'physician', 'primary care', 'urgent care', 'pediatric', 'health center'],
      preset: `
DESIGN SYSTEM — Medical Practice / Clinic (clinical light, trust) :
• Hero: SPLIT — doctor/waiting-room photo on the left, intro + "Book an Appointment" button on the right
• Background: #f8fafc (slightly bluish white) · Accent: #0ea5e9 · Secondary: #10b981
• Surfaces: bg-white border border-slate-200 rounded-xl shadow-sm
• Text: text-slate-900 Inter 700 headings, text-slate-600 body
• Type: Inter only — nothing fancy in a medical context
• Nav: white background border-b, sky-blue logo, prominent blue "Book Online" button
• Photos: https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=1920&h=1080&fit=crop | https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1551190822-a9333d879b1f?w=800&h=600&fit=crop`,
    },
    {
      id: 'dental-premium',
      keywords: ['dentiste', 'dentaire', 'orthodontiste', 'implant', 'blanchiment', 'orthodontie', 'chirurgien-dentiste', 'sourire', 'esthétique dentaire', 'dentist', 'dental', 'orthodontist', 'whitening', 'smile', 'invisalign'],
      preset: `
DESIGN SYSTEM — Dental Practice (premium light, smiles) :
• Hero: FULLSCREEN — smile/office photo with a 30% white overlay, centered navy text
• Background: #ffffff · Accent: #0284c7 (bright sky blue) · Secondary: #0ea5e9
• Surfaces: bg-sky-50 border border-sky-100 rounded-2xl shadow-sm
• Text: text-sky-900 Inter 800 headings, text-sky-700 body
• Visual accents: stylized tooth icons, blue dots, "Pain-Free" and "Laser Technology" badges
• Nav: white background, logo with a tooth icon, bright blue "Book Now" CTA
• Photos: https://images.unsplash.com/photo-1588776814546-1ffbb1e7e4e6?w=1920&h=1080&fit=crop | https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&h=600&fit=crop`,
    },
    {
      id: 'pharma-clean',
      keywords: ['pharmacie', 'pharmacien', 'médicament', 'parapharmacie', 'ordonnance', 'vaccin', 'officine', 'pharmacy', 'pharmacist', 'drugstore', 'prescription', 'vaccine'],
      preset: `
DESIGN SYSTEM — Pharmacy (light, health colors) :
• Hero: EDITORIAL — "Your health, our priority" style heading on the left, pharmacist photo on the right
• Background: #f0fdf4 (very light green) · Accent: #16a34a (pharmacy green) · Secondary: #0ea5e9
• Surfaces: bg-white border border-green-100 rounded-xl shadow-sm
• Text: text-green-900 Inter 700 headings, text-green-700 body
• Nav: white background, prominent green cross in the logo, "Hours" and "Services" up front
• Photos: https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=1920&h=1080&fit=crop | https://images.unsplash.com/photo-1628771065518-0d82f1938462?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=800&h=600&fit=crop`,
    },
  ],

  // ╔══════════════════════════════════════════════════════════════════════════╗
  // ║  WELLNESS & BEAUTY                                                       ║
  // ╚══════════════════════════════════════════════════════════════════════════╝

  wellness: [
    {
      id: 'spa-light',
      keywords: ['spa', 'massage', 'soin', 'détente', 'relaxation', 'bien-être', 'hammam', 'sauna', 'thalasso', 'institut', 'beauty', 'beauté', 'esthétique', 'facial', 'skincare', 'day spa', 'med spa', 'esthetician'],
      preset: `
DESIGN SYSTEM — Spa / Beauty Studio (natural light, softness) :
• Hero: FULLSCREEN — h-screen treatment image with a very light overlay, centered white Playfair italic heading
• Background: #faf8f5 (cream) · Accent: #78716c (stone) · Secondary: #d4a574 (earth)
• Surfaces: bg-white border border-stone-200 rounded-3xl shadow-sm
• Text: text-stone-800 Playfair Display italic headings, text-stone-600 light Inter body
• Nav: cream background, spaced-out Inter 400 links, stone "Book a Treatment" CTA
• Photos: https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1920&h=1080&fit=crop | https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1519415943484-9fa1873496d4?w=800&h=600&fit=crop`,
    },
    {
      id: 'yoga-dark',
      keywords: ['yoga', 'méditation', 'mindfulness', 'retraite', 'pleine conscience', 'ayurvéda', 'holistique', 'naturopathie', 'coaching', 'développement personnel', 'meditation', 'retreat', 'holistic', 'pilates', 'breathwork', 'personal growth'],
      preset: `
DESIGN SYSTEM — Yoga / Meditation (dark forest, serenity) :
• Hero: TYPO-GIANT — zen quote in Playfair Display italic text-5xl on a forest background, background image at opacity-20
• Background: #0a1208 (deep forest green) · Accent: #86efac (light sage green) · Secondary: #fbbf24
• Surfaces: bg-[#0f1a0e] border border-green-900/40 rounded-3xl
• Text: text-white Playfair Display italic headings, text-green-100 body — visual poetry
• Nav: transparent background → backdrop-blur, minimalist logo, sage green "Join" button
• Photos: https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=1920&h=1080&fit=crop | https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=800&h=600&fit=crop`,
    },
    {
      id: 'hair-bold',
      keywords: ['coiffeur', 'coiffure', 'salon', 'barbier', 'barbershop', 'ongles', 'nail', 'make-up', 'maquillage', 'coloriste', 'extensions', 'lissage', 'hair', 'barber', 'hairstylist', 'makeup', 'colorist', 'blowout'],
      preset: `
DESIGN SYSTEM — Hair Salon / Barbershop (bold, attitude) :
• Hero: SPLIT — large model/haircut photo on the left (cropped edges), bold text + "Book Now" on the right
• Background: #111111 · Accent: #f59e0b (amber) or #ec4899 (pink) depending on clientele · Secondary: #ffffff
• Surfaces: bg-[#1a1a1a] border-0 rounded-xl
• Text: text-white Inter 900 uppercase headings, text-gray-400 body
• Type: Inter 900 UPPERCASE for the salon name, never Playfair
• Nav: black background, typographic logo, "Book Now" link in the accent color
• Photos: https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=1920&h=1080&fit=crop | https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1560869713-7d0a29430803?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=800&h=600&fit=crop`,
    },
  ],

  // ╔══════════════════════════════════════════════════════════════════════════╗
  // ║  RETAIL & COMMERCE                                                       ║
  // ╚══════════════════════════════════════════════════════════════════════════╝

  retail: [
    {
      id: 'fashion-light',
      keywords: ['mode', 'fashion', 'vêtement', 'vêtements', 'prêt-à-porter', 'accessoire', 'collection', 'tendance', 'lookbook', 'clothing', 'apparel', 'ready-to-wear', 'accessories', 'streetwear'],
      preset: `
DESIGN SYSTEM — Fashion (clean light, Zara/SSENSE) :
• Hero: FULLSCREEN — full-screen lifestyle model shot, minimal overlay, white text bottom-left
• Background: #ffffff · Accent: #111827 (black) · Badges: #dc2626 (sale red)
• Surfaces: bg-gray-50 border border-gray-200 shadow-sm rounded-lg
• Text: text-gray-900 Inter 700 headings, text-gray-600 descriptions
• Product grid: 4 columns on desktop, aspect-square images on white, zoom on hover
• Nav: white background border-b, horizontal categories, cart/search icons
• Photos: https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920&h=1080&fit=crop | https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=600&fit=crop | https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=600&fit=crop | https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop`,
    },
    {
      id: 'luxury-dark',
      keywords: ['luxe', 'premium', 'bijoux', 'jewelry', 'montre', 'watch', 'maroquinerie', 'cuir', 'exclusif', 'haut de gamme', 'joaillerie', 'haute couture', 'couture', 'luxury', 'leather goods', 'exclusive', 'high-end', 'fine jewelry'],
      preset: `
DESIGN SYSTEM — Luxury / Leather Goods (premium dark minimalism) :
• Hero: MINIMAL CENTERED — black background, pale gold logo, white Playfair Display 300 text-5xl heading, white outline CTA, lots of negative space
• Background: #0a0a0a · Accent: #d4af70 (pale gold, never flashy) · Secondary: #ffffff
• Surfaces: bg-[#141414] border border-white/10 — silence and space
• Text: text-white Playfair Display 300 hero (light weight = luxury), Inter 300 body
• Type: Playfair Display weight 300 only for hero headings — never bold in luxury
• Nav: transparent background, minimalist logo, letter-spacing-widest links
• Photos: https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&h=800&fit=crop | https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1549572082-8b9e2d9e7e34?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&h=600&fit=crop`,
    },
    {
      id: 'home-decor',
      keywords: ['décoration', 'décor', 'maison', 'meuble', 'intérieur', 'mobilier', 'design d\'intérieur', 'luminaire', 'céramique', 'artisanat', 'fait main', 'handmade', 'home decor', 'furniture', 'lighting', 'ceramics', 'crafts'],
      preset: `
DESIGN SYSTEM — Home Decor / Crafts (editorial light, store ambiance) :
• Hero: EDITORIAL — large heading on the left, big product photo bleeding off the right edge
• Background: #fdf9f4 (warm ivory) · Accent: #92400e (caramel brown) · Secondary: #d4a574
• Surfaces: bg-white border border-amber-100 rounded-2xl shadow-sm
• Text: text-stone-900 Playfair Display 700 headings, text-stone-600 Inter body
• Photos: https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1920&h=1080&fit=crop | https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=800&h=600&fit=crop`,
    },
  ],

  // ╔══════════════════════════════════════════════════════════════════════════╗
  // ║  REAL ESTATE & ARCHITECTURE                                              ║
  // ╚══════════════════════════════════════════════════════════════════════════╝

  realestate: [
    {
      id: 'agency-dark',
      keywords: ['agence immobilière', 'immobilier', 'appartement', 'maison', 'vente', 'location', 'propriété', 'bien', 'mandat', 'estimation', 'promoteur', 'promotion immobilière', 'real estate', 'realtor', 'apartment', 'homes for sale', 'rental', 'property', 'listing', 'brokerage'],
      preset: `
DESIGN SYSTEM — Real Estate Agency (premium dark, exclusivity) :
• Hero: FULLSCREEN — aerial view or luxury facade, #0a0a0a/70 overlay, centered white Playfair Display heading
• Background: #0c0c0c · Accent: #d4af70 (gold) · Secondary: #ffffff
• Surfaces: bg-[#161616] border border-white/10 rounded-xl
• Text: text-white Playfair Display 700 headings, text-gray-400 Inter body
• Listing cards: aspect-video image, gold "Exclusive" badges, price in white font-bold
• Nav: #0c0c0c background, Playfair logo, gold "Get a Free Home Valuation" CTA
• Photos: https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1920&h=1080&fit=crop | https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=800&h=600&fit=crop`,
    },
    {
      id: 'architect-editorial',
      keywords: ['architecte', 'architecture', 'design', 'bureau d\'études', 'cabinet', 'plan', 'rénovation', 'construction', 'projet', 'maquette', 'décorateur', 'architect', 'renovation', 'project'],
      preset: `
DESIGN SYSTEM — Architecture Firm (minimalist editorial) :
• Hero: EDITORIAL — "01" section number in terracotta, Playfair Display 900 heading, full-bleed image on the right that bleeds off the edge
• Background: #f5f0e8 (cream paper) · Accent: #0c0c0c (total black) · Numbers: #c2410c (terracotta)
• Surfaces: bg-white border-0 — play with space and proportion
• Text: text-black massive Playfair Display 900 headings, text-stone-600 Inter body
• Type: extreme contrast between Playfair 900 (headings) and Inter 300 (body)
• Nav: cream background, Inter 500 uppercase spacing-widest links
• Photos: https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=1920&h=1080&fit=crop | https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop`,
    },
  ],

  // ╔══════════════════════════════════════════════════════════════════════════╗
  // ║  TECH & DIGITAL                                                          ║
  // ╚══════════════════════════════════════════════════════════════════════════╝

  tech: [
    {
      id: 'saas-startup',
      keywords: ['saas', 'startup', 'app', 'application', 'plateforme', 'product', 'growth', 'users', 'viral', 'scale', 'no-code', 'automation', 'workflow', 'platform'],
      preset: `
DESIGN SYSTEM — SaaS Startup (dark indigo/violet, energetic) :
• Hero: CENTERED — "✦ New" badge → indigo→pink gradient heading text-5xl → subheading → CTA → key figures
• Background: #060818 · Accent: gradient #6366f1→#8b5cf6 · Secondary: #06b6d4 (cyan)
• Surfaces: bg-white/5 border border-white/10 backdrop-blur-sm rounded-2xl
• Text: text-white Inter 800 headings, text-slate-400 body, badges bg-indigo-500/20 text-indigo-300
• Nav: #060818 background, gradient logo, gradient "Start for Free" button
• Photos: https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=800&fit=crop | https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=600&fit=crop`,
    },
    {
      id: 'developer-tool',
      keywords: ['api', 'sdk', 'cli', 'developer', 'développeur', 'devops', 'infrastructure', 'cloud', 'monitoring', 'logs', 'open source', 'terminal', 'git', 'déploiement', 'deployment'],
      preset: `
DESIGN SYSTEM — Developer Tool / API (black terminal, code green) :
• Hero: SPLIT — left: bold Inter 900 heading + description + green CTA; right: "terminal window" with static code (bg-black rounded-xl border border-white/20 font-mono text-green-400)
• Background: #000000 · Accent: #22c55e (terminal green) · Secondary: #f59e0b (warning)
• Surfaces: bg-[#0d0d0d] border border-white/10
• Text: text-white Inter 900 headings, text-gray-400 body, code text-green-400 font-mono
• Nav: black background, monospaced logo, prominent "Docs" and "GitHub" links
• Photos: https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=600&fit=crop`,
    },
    {
      id: 'digital-agency',
      keywords: ['agence digitale', 'agence web', 'agence marketing', 'communication', 'publicité', 'branding', 'stratégie digitale', 'SEO', 'réseaux sociaux', 'growth hacking', 'digital agency', 'web agency', 'marketing agency', 'advertising', 'seo', 'social media'],
      preset: `
DESIGN SYSTEM — Digital Agency (black, orange, assertive) :
• Hero: TYPO-GIANT — text-7xl md:text-9xl heading spanning the full width, keyword in orange, black background
• Background: #0c0c0c · Accent: #f97316 (burnt orange) · Secondary: #ffffff
• Surfaces: bg-[#141414] border-0 — edges = spacing, not lines
• Text: text-white Inter 900 UPPERCASE section headings, text-gray-400 Inter body
• Nav: black background, white typographic logo, orange CTA
• Photos: https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&h=600&fit=crop`,
    },
  ],

  // ╔══════════════════════════════════════════════════════════════════════════╗
  // ║  CREATIVE & PORTFOLIO                                                    ║
  // ╚══════════════════════════════════════════════════════════════════════════╝

  creative: [
    {
      id: 'minimal-bw',
      keywords: ['photographe', 'photographer', 'designer', 'graphiste', 'minimal', 'épuré', 'portfolio', 'works', 'projects', 'photography'],
      preset: `
DESIGN SYSTEM — Minimalist Portfolio (radical black/white) :
• Hero: TYPO-GIANT — name in text-8xl Playfair Display, title in text-gray-500 below, scroll indicator
• Background: #080808 · Accent: #ffffff · Secondary: #444444
• Surfaces: border border-white/10, hover:border-white/30 transition
• Text: text-white Playfair Display 900 headings, text-gray-500 Inter body
• Project grid: dark overlay on hover with title + category in white
• Photos: https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop | https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=600&fit=crop`,
    },
    {
      id: 'editorial-cream',
      keywords: ['fashion', 'mode', 'art', 'illustration', 'direction artistique', 'branding', 'brand', 'identité visuelle', 'créatif', 'artiste', 'art direction', 'visual identity', 'artist'],
      preset: `
DESIGN SYSTEM — Editorial Portfolio (cream, strong contrast) :
• Hero: EDITORIAL — Playfair Display 900 heading over 2 asymmetric columns, image bleeding off the right, terracotta section numbers
• Background: #f5f0e8 (cream paper) · Accent: #000000 · Numbers: #c2410c
• Surfaces: bg-white border-0 — white space and proportion
• Text: text-black Playfair Display 900 headings, text-stone-600 Inter 300 body
• Nav: cream background, Inter 500 uppercase spacing-widest links
• Photos: https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1523413555158-571e78758416?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop`,
    },
    {
      id: 'vibrant-bento',
      keywords: ['motion', '3d', 'animation', 'neon', 'digital', 'ui', 'ux', 'développeur créatif', 'creative technologist', 'colorful', 'creative developer'],
      preset: `
DESIGN SYSTEM — Vibrant / Digital Portfolio (bento, glassmorphism) :
• Hero: BENTO GRID — 3×2 grid: one large card = name + gradient title, other cards = projects with hover
• Background: #0d0d0d · Accent: gradient from-fuchsia-500 via-violet-500 to-cyan-400 · Secondary: #f0abfc
• Surfaces: bg-white/5 border border-white/10 rounded-2xl backdrop-blur glassmorphism
• Text: text-white Inter 900 gradient name, text-gray-400 body
• Nav: transparent → blur, white links, animated dot before the CTA
• Photos: https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop`,
    },
  ],

  // ╔══════════════════════════════════════════════════════════════════════════╗
  // ║  AGRICULTURE & FOOD PRODUCTION                                           ║
  // ╚══════════════════════════════════════════════════════════════════════════╝

  agriculture: [
    {
      id: 'farm-organic',
      keywords: ['ferme', 'agriculteur', 'agriculture', 'bio', 'biologique', 'maraîcher', 'producteur', 'local', 'circuit court', 'panier', 'AMAP', 'légumes', 'fruits', 'élevage', 'farm', 'farmer', 'organic', 'csa', 'farm-to-table', 'vegetables', 'produce', 'ranch'],
      preset: `
DESIGN SYSTEM — Farm / Organic Producer (earthy light, authentic) :
• Hero: FULLSCREEN — h-screen field/harvest photo, from-green-900/40 overlay, white Playfair italic heading
• Background: #fafaf5 (grassy off-white) · Accent: #16a34a (meadow green) · Secondary: #92400e (earth)
• Surfaces: bg-white border border-green-100 rounded-2xl shadow-sm
• Text: text-green-900 Playfair Display 700 headings, text-green-700 Inter body
• Nav: white background, logo with a leaf, green "Order" button
• Photos: https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1920&h=1080&fit=crop | https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&h=600&fit=crop`,
    },
    {
      id: 'vineyard-premium',
      keywords: ['vigne', 'vignoble', 'vin', 'cave', 'domaine', 'château', 'cuvée', 'millésime', 'dégustation', 'oenotourisme', 'terroir', 'appellation', 'AOC', 'vineyard', 'winery', 'wine', 'tasting room', 'vintage', 'estate'],
      preset: `
DESIGN SYSTEM — Winery / Vineyard (warm dark, prestige) :
• Hero: SPLIT 50/50 — text on the left (estate name in gold Playfair italic, vintage), vineyard photo on the right
• Background: #0d0900 (night brown) · Accent: #c9a84c (warm gold) · Secondary: #8B5E3C
• Surfaces: bg-[#1a1208] border border-[#c9a84c]/20 rounded-xl
• Text: text-[#f5e6c8] Playfair Display italic headings, text-[#a89070] Inter body
• Nav: centered Playfair logo, letter-spacing-widest links, gold "Shop Wines" CTA
• Photos: https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=1920&h=1080&fit=crop | https://images.unsplash.com/photo-1474722883778-792e7990302f?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1559628233-100c798642d5?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800&h=600&fit=crop`,
    },
    {
      id: 'food-producer',
      keywords: ['conserverie', 'fromagerie', 'charcuterie', 'épicerie fine', 'traiteur', 'confiture', 'miel', 'huile', 'artisan agroalimentaire', 'transformation', 'produits régionaux', 'cheese shop', 'deli', 'specialty foods', 'jam', 'honey', 'olive oil', 'catering'],
      preset: `
DESIGN SYSTEM — Specialty Food Shop / Artisan Producer (warm light) :
• Hero: EDITORIAL — large "Made with passion" style heading on the left, big product photo bleeding off the right
• Background: #fdf6ed (cream) · Accent: #b45309 (caramel amber) · Secondary: #92400e
• Surfaces: bg-white border border-amber-100 rounded-2xl shadow-sm
• Text: text-stone-900 Playfair Display 700 headings, text-stone-600 Inter body
• Photos: https://images.unsplash.com/photo-1542838132-92c53300491e?w=1920&h=1080&fit=crop | https://images.unsplash.com/photo-1490885578174-acda8905c2c6?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1519867219-3f46ef84fcdd?w=800&h=600&fit=crop`,
    },
  ],

  // ╔══════════════════════════════════════════════════════════════════════════╗
  // ║  EDUCATION & TRAINING                                                    ║
  // ╚══════════════════════════════════════════════════════════════════════════╝

  education: [
    {
      id: 'school-trust',
      keywords: ['école', 'lycée', 'collège', 'université', 'établissement', 'enseignement', 'scolaire', 'académique', 'scolarité', 'inscription', 'rentrée', 'formation initiale', 'school', 'high school', 'college', 'university', 'academy', 'enrollment', 'admissions'],
      preset: `
DESIGN SYSTEM — School / Academic Institution (light, trust) :
• Hero: SPLIT — institutional hook on the left, students/campus photo on the right
• Background: #ffffff · Accent: #2563eb (blue) · Secondary: #059669 (success green)
• Surfaces: bg-slate-50 border border-slate-200 rounded-xl shadow-sm
• Text: text-slate-900 Inter 700 headings, text-slate-600 body
• Hero stats: graduation rate, years established, alumni — formatted text-4xl font-black text-blue-600
• Nav: white background border-b, institutional logo, blue "Apply Now" CTA
• Photos: https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1920&h=1080&fit=crop | https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=800&h=600&fit=crop`,
    },
    {
      id: 'elearning-modern',
      keywords: ['e-learning', 'formation en ligne', 'cours en ligne', 'MOOC', 'tutoriel', 'coaching', 'mentor', 'certification', 'compétence', 'upskilling', 'bootcamp', 'online course', 'tutorial', 'training'],
      preset: `
DESIGN SYSTEM — E-Learning / Training (modern dark, impact) :
• Hero: CENTERED — "⚡ 12,000+ learners" badge → indigo→cyan gradient heading → "Start for Free" CTA → partner company logos
• Background: #060818 · Accent: #6366f1 → #06b6d4 · Secondary: #f59e0b ("Pro" badge)
• Surfaces: bg-white/5 border border-white/10 backdrop-blur rounded-2xl
• Text: text-white Inter 800 headings, text-slate-400 body
• Course cards: image, duration, level, "Popular" badge, progress bar
• Nav: #060818 background, logo, "Log In" outline, "Get Started" filled gradient
• Photos: https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=1920&h=1080&fit=crop | https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?w=800&h=600&fit=crop`,
    },
  ],

  // ╔══════════════════════════════════════════════════════════════════════════╗
  // ║  DEFENSE & SECURITY                                                      ║
  // ╚══════════════════════════════════════════════════════════════════════════╝

  defense: [
    {
      id: 'cybersecurity',
      keywords: ['cybersécurité', 'sécurité informatique', 'pentesting', 'audit sécurité', 'SOC', 'SIEM', 'zero trust', 'ransomware', 'threat', 'vulnerabilité', 'RGPD sécurité', 'firewall', 'hacking', 'red team', 'cybersecurity', 'infosec', 'security audit', 'vulnerability'],
      preset: `
DESIGN SYSTEM — Cybersecurity (dark terminal, alert red) :
• Hero: SPLIT — left: "Protect your systems" style Inter 900 heading + threat bullet points + CTA; right: animated network visualization (connected SVG dots on black)
• Background: #000000 · Accent: #ef4444 (alert red) · Secondary: #22c55e ("secure" green)
• Surfaces: bg-[#0d0d0d] border border-red-900/50 rounded-xl
• Text: text-white Inter 900 headings, text-gray-400 body, alerts text-red-400 font-mono
• Type: Inter + font-mono for technical terms (CVE, IP, etc.)
• Nav: black background, logo with a shield, red "Free Security Audit" CTA
• Photos: https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1920&h=1080&fit=crop | https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1555066931-bf19f8fd1085?w=800&h=600&fit=crop`,
    },
    {
      id: 'defense-industry',
      keywords: ['défense', 'sécurité nationale', 'armement', 'militaire', 'renseignement', 'industrie de défense', 'système de sécurité', 'gardiennage', 'surveillance', 'protection', 'securitas', 'national security', 'military', 'intelligence', 'defense contractor', 'security guard', 'security services'],
      preset: `
DESIGN SYSTEM — Defense / Security Industry (severe dark navy) :
• Hero: FULLSCREEN — forces/equipment image with navy/70 overlay, white uppercase Inter 900 heading, thin underline, "Learn More" CTA
• Background: #020814 (deep navy) · Accent: #1d4ed8 (government blue) · Secondary: #64748b
• Surfaces: bg-white/5 border border-blue-900/30 rounded-lg
• Text: text-white Inter 800 uppercase headings, text-slate-300 body
• Type: Inter only, systematic uppercase for sections — seriousness and hierarchy
• Nav: #020814 background border-b border-blue-900/50, sober logo, no emoji
• Photos: https://images.unsplash.com/photo-1509023464722-18d996393ca8?w=1920&h=1080&fit=crop | https://images.unsplash.com/photo-1547153760-18fc86324498?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1561525155-a2bd73c1451d?w=800&h=600&fit=crop`,
    },
  ],

  // ╔══════════════════════════════════════════════════════════════════════════╗
  // ║  EVENTS & ENTERTAINMENT                                                  ║
  // ╚══════════════════════════════════════════════════════════════════════════╝

  events: [
    {
      id: 'wedding',
      keywords: ['mariage', 'wedding', 'wedding planner', 'traiteur mariage', 'cérémonie', 'fleuriste mariage', 'photographe mariage', 'salle de mariage', 'réception', 'ceremony', 'florist', 'bridal', 'wedding venue', 'reception'],
      preset: `
DESIGN SYSTEM — Weddings (romantic light, elegance) :
• Hero: FULLSCREEN — h-screen couple or floral decor photo, 20% white overlay, centered white Playfair Display italic text-6xl heading
• Background: #fdfaf7 (ivory white) · Accent: #be9b7b (champagne/blush) · Secondary: #d4a0a0 (nude pink)
• Surfaces: bg-white border border-rose-100 rounded-3xl shadow-sm
• Text: text-stone-800 Playfair Display 600 italic headings, text-stone-500 Inter 300 body
• Nav: white background, floral logo, Playfair italic links, "Contact Us" CTA
• Photos: https://images.unsplash.com/photo-1519741497674-611481863552?w=1920&h=1080&fit=crop | https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1502635385003-ee1e6a1a742d?w=800&h=600&fit=crop`,
    },
    {
      id: 'nightlife',
      keywords: ['boîte de nuit', 'nightclub', 'club', 'bar', 'concert', 'festival', 'DJ', 'soirée', 'spectacle', 'événement', 'after', 'rooftop', 'lounge', 'entertainment', 'dj', 'party', 'live music', 'show'],
      preset: `
DESIGN SYSTEM — Nightlife / Club (total black, neon) :
• Hero: FULLSCREEN — stage/crowd photo with 60% black overlay, Inter 900 UPPERCASE heading in a violet→pink→cyan gradient text-7xl
• Background: #000000 · Accent: gradient from-violet-500 via-pink-500 to-cyan-400 · Secondary: #f0abfc
• Surfaces: bg-white/5 border border-white/10 rounded-2xl backdrop-blur glassmorphism
• Text: text-white Inter 900 headings, text-gray-400 body
• Buttons: violet→pink gradient with glow (box-shadow: 0 0 20px rgba(167,139,250,0.5))
• Nav: transparent black → blur, typographic logo, gradient "Book a Table" CTA
• Photos: https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=1920&h=1080&fit=crop | https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1571266028243-e4733b0f0bb0?w=800&h=600&fit=crop`,
    },
    {
      id: 'corporate-events',
      keywords: ['événementiel', 'organisateur', 'conférence', 'séminaire', 'incentive', 'team building', 'gala', 'salon professionnel', 'congrès', 'networking', 'event planner', 'conference', 'seminar', 'trade show', 'convention'],
      preset: `
DESIGN SYSTEM — Corporate Events (dark blue, professional) :
• Hero: SPLIT — key figures (500+ events, 50K+ attendees) on the left, upscale event photo on the right
• Background: #0a0f1e · Accent: #6366f1 · Secondary: #f59e0b
• Surfaces: bg-white/5 border border-indigo-900/50 rounded-xl backdrop-blur
• Text: text-white Inter 800 headings, text-indigo-100 body, stats text-5xl font-black text-indigo-400
• Photos: https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1920&h=1080&fit=crop | https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&h=600&fit=crop`,
    },
  ],

  // ╔══════════════════════════════════════════════════════════════════════════╗
  // ║  CONSTRUCTION & TRADES                                                   ║
  // ╚══════════════════════════════════════════════════════════════════════════╝

  construction: [
    {
      id: 'btp-dark',
      keywords: ['BTP', 'construction', 'bâtiment', 'entreprise de construction', 'génie civil', 'maçon', 'charpentier', 'couvreur', 'plombier', 'électricien', 'artisan', 'travaux', 'contractor', 'general contractor', 'builder', 'roofer', 'roofing', 'plumber', 'plumbing', 'electrician', 'hvac', 'carpenter', 'masonry', 'handyman'],
      preset: `
DESIGN SYSTEM — Construction / Trades (dark with site yellow, strength) :
• Hero: FULLSCREEN — job site/completed project photo with #111/70 overlay, white Inter 900 UPPERCASE text-6xl heading, yellow "Free Estimate" badge
• Background: #111111 · Accent: #f59e0b (construction yellow) · Secondary: #ffffff
• Surfaces: bg-[#1a1a1a] border border-yellow-900/50 rounded-xl
• Text: text-white Inter 900 uppercase headings, text-gray-300 body
• Stats: years of experience, projects completed, warranty — in text-5xl font-black text-yellow-400
• Nav: #111 background, logo with a tool icon, yellow "Free Estimate" CTA
• Photos: https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&h=1080&fit=crop | https://images.unsplash.com/photo-1581094271901-8022df4466f9?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&h=600&fit=crop`,
    },
    {
      id: 'interior-design',
      keywords: ['architecte d\'intérieur', 'design d\'intérieur', 'décoration intérieure', 'aménagement', 'rénovation', 'home staging', 'feng shui', 'espace de vie', 'interior design', 'interior designer', 'remodel', 'remodeling', 'renovation'],
      preset: `
DESIGN SYSTEM — Interior Design (editorial light, inspiration) :
• Hero: EDITORIAL — full-bleed project photo on the right, "Let's rethink your space" style Playfair 700 heading on the left
• Background: #faf7f4 (warm white) · Accent: #44403c (dark stone) · Secondary: #d4a574
• Surfaces: bg-white border border-stone-200 rounded-2xl shadow-sm
• Text: text-stone-900 Playfair Display 700 headings, text-stone-600 Inter body
• Portfolio: before/after grid, "Living Room", "Kitchen", "Bedroom" labels
• Photos: https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1920&h=1080&fit=crop | https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop`,
    },
  ],

  // ╔══════════════════════════════════════════════════════════════════════════╗
  // ║  AUTOMOTIVE                                                              ║
  // ╚══════════════════════════════════════════════════════════════════════════╝

  automotive: [
    {
      id: 'dealership-dark',
      keywords: ['concession', 'concessionnaire', 'voiture', 'automobile', 'véhicule', 'moto', 'occasion', 'neuf', 'leasing', 'LOA', 'financement auto', 'garage', 'dealership', 'car dealer', 'cars', 'vehicle', 'motorcycle', 'pre-owned', 'used cars', 'auto financing'],
      preset: `
DESIGN SYSTEM — Car Dealership (premium dark, power) :
• Hero: FULLSCREEN — h-screen side-profile car photo, 50% black overlay, white Inter 900 UPPERCASE text-7xl heading
• Background: #0a0a0a · Accent: #ef4444 (sporty red) · Secondary: #ffffff
• Surfaces: bg-[#141414] border border-white/10 rounded-xl
• Text: text-white Inter 900 uppercase headings, text-gray-400 body, prices text-red-400 font-black
• Vehicle cards: aspect-video image, mileage, year, fuel type, price
• Nav: black background, red logo, red "Build Yours" CTA
• Photos: https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1920&h=1080&fit=crop | https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&h=600&fit=crop`,
    },
    {
      id: 'garage-bold',
      keywords: ['garage', 'mécanique', 'réparation', 'entretien', 'révision', 'pneu', 'carrosserie', 'contrôle technique', 'dépannage', 'auto repair', 'mechanic', 'repair shop', 'oil change', 'tires', 'body shop', 'towing'],
      preset: `
DESIGN SYSTEM — Auto Repair Shop (bold black-yellow, trust) :
• Hero: SPLIT — list of services + "Quote within 24h" on the left, mechanic-at-work photo on the right
• Background: #111111 · Accent: #f59e0b (yellow-orange) · Secondary: #ffffff
• Surfaces: bg-[#1c1c1c] border border-yellow-900/30 rounded-xl
• Text: text-white Inter 900 uppercase headings, text-gray-300 body
• Service badges: rounded-full bg-yellow-500/20 text-yellow-300 font-bold
• Nav: black background, logo with a wrench, yellow "Book Service" button
• Photos: https://images.unsplash.com/photo-1632823471565-1ecdf5c6da36?w=1920&h=1080&fit=crop | https://images.unsplash.com/photo-1625047509248-ec889cbff17f?w=800&h=600&fit=crop`,
    },
  ],

  // ╔══════════════════════════════════════════════════════════════════════════╗
  // ║  TRAVEL & TOURISM                                                        ║
  // ╚══════════════════════════════════════════════════════════════════════════╝

  travel: [
    {
      id: 'luxury-travel',
      keywords: ['agence de voyage', 'voyages', 'séjour', 'circuit', 'croisière', 'hotel', 'hôtel', 'luxe', 'sur mesure', 'privatif', 'villa', 'resort', 'travel agency', 'trips', 'cruise', 'luxury', 'tailor-made', 'private', 'getaway'],
      preset: `
DESIGN SYSTEM — Luxury Travel Agency (cinematic dark) :
• Hero: FULLSCREEN — h-screen spectacular destination photo, 40% black overlay, centered white Playfair Display italic text-6xl heading like "The world as you've never seen it"
• Background: #0a0a0a · Accent: #d4af70 (travel gold) · Secondary: #ffffff
• Surfaces: bg-[#141414] border border-[#d4af70]/20 rounded-2xl
• Text: text-white Playfair Display italic headings, text-gray-300 Inter body
• Destination cards: full-card image, overlay on hover with price and duration
• Nav: transparent → blur, Playfair logo, gold "Plan My Trip" CTA
• Photos: https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1920&h=1080&fit=crop | https://images.unsplash.com/photo-1548574505-5e239809ee19?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1530521954074-e64f6810b32d?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1551918120-9739cb430c6d?w=800&h=600&fit=crop`,
    },
    {
      id: 'adventure-bold',
      keywords: ['aventure', 'randonnée', 'trek', 'expédition', 'outdoor', 'nature', 'montagne', 'surf', 'kitesurf', 'plongée', 'escalade', 'sport', 'adrénaline', 'adventure', 'hiking', 'expedition', 'mountain', 'scuba', 'climbing', 'rafting', 'adrenaline'],
      preset: `
DESIGN SYSTEM — Adventure / Outdoor Sports (dark forest green, adrenaline) :
• Hero: FULLSCREEN — spectacular action/nature photo, from-black/60 to-transparent overlay, white Inter 900 UPPERCASE text-7xl heading bottom-left
• Background: #0a1208 · Accent: #22c55e (bright green) · Secondary: #f59e0b
• Surfaces: bg-[#0f1a0e] border border-green-800/50 rounded-xl
• Text: text-white Inter 900 uppercase headings, text-green-100 body
• Activity cards: image + "Level" badge, duration, price
• Nav: transparent → backdrop-blur, logo with a mountain, bright green "Book Now" button
• Photos: https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1920&h=1080&fit=crop | https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1551632436-cbf8dd35adfa?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1539108136310-43e4f4b9bd59?w=800&h=600&fit=crop`,
    },
  ],

  // ╔══════════════════════════════════════════════════════════════════════════╗
  // ║  NGO & PUBLIC SECTOR                                                     ║
  // ╚══════════════════════════════════════════════════════════════════════════╝

  ngo: [
    {
      id: 'association',
      keywords: ['association', 'ONG', 'fondation', 'bénévolat', 'don', 'solidarité', 'humanitaire', 'caritatif', 'cause', 'engagement', 'impact', 'social', 'nonprofit', 'non-profit', 'foundation', 'volunteer', 'donate', 'donation', 'charity', 'humanitarian'],
      preset: `
DESIGN SYSTEM — Nonprofit / NGO (committed, warm light) :
• Hero: FULLSCREEN — h-screen field/impact photo, from-orange-900/50 overlay, centered white Inter 900 heading, live donation counter
• Background: #ffffff · Accent: #f97316 (energetic orange) · Secondary: #10b981
• Surfaces: bg-orange-50 border border-orange-100 rounded-2xl shadow-sm
• Text: text-stone-900 Inter 700 headings, text-stone-600 body
• Main CTA: prominent orange "Donate", always visible
• Nav: white background, logo with a heart/hand icon, orange "Donate" button
• Photos: https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=1920&h=1080&fit=crop | https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=800&h=600&fit=crop | https://images.unsplash.com/photo-1593113598332-cd288d649433?w=800&h=600&fit=crop`,
    },
    {
      id: 'municipality',
      keywords: ['mairie', 'commune', 'municipalité', 'collectivité', 'service public', 'administration', 'citoyen', 'ville', 'quartier', 'communauté', 'intercommunalité', 'city hall', 'town', 'municipality', 'county', 'public services', 'city of'],
      preset: `
DESIGN SYSTEM — City / Local Government (institutional light) :
• Hero: EDITORIAL — photo of the town on the left, institutional heading + "Online Services" on the right
• Background: #ffffff · Accent: #1d4ed8 (civic blue) · Secondary: #064e3b (green)
• Surfaces: bg-blue-50 border border-blue-100 rounded-lg shadow-sm
• Text: text-blue-900 Inter 700 headings, text-blue-700 body
• Service cards: icon + title + description, 3-column grid
• Nav: white background border-b border-blue-200, seal + town name, key service links
• Photos: https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=1920&h=1080&fit=crop | https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=800&h=600&fit=crop`,
    },
  ],

  // ╔══════════════════════════════════════════════════════════════════════════╗
  // ║  MEDIA & CONTENT                                                         ║
  // ╚══════════════════════════════════════════════════════════════════════════╝

  media: [
    {
      id: 'editorial-light',
      keywords: ['blog', 'magazine', 'média', 'journal', 'actualité', 'culture', 'lifestyle', 'podcast', 'newsletter', 'news'],
      preset: `
DESIGN SYSTEM — Blog / Editorial Magazine (light, made for reading) :
• Hero: EDITORIAL — very large featured-article headline, category in red, image on the right
• Background: #ffffff · Accent: #1c1917 · Tags: #dc2626 or #7c3aed
• Surfaces: bg-white, border-t border-stone-200 dividers
• Text: text-stone-900 Playfair Display headings, text-stone-700 Inter body leading-relaxed
• Photos: https://images.unsplash.com/photo-1455390582262-044cdead277a?w=1920&h=1080&fit=crop | https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&h=500&fit=crop`,
    },
    {
      id: 'dark-media',
      keywords: ['streaming', 'vidéo', 'YouTube', 'twitch', 'influencer', 'contenu', 'creator', 'chaîne', 'podcast dark', 'video', 'youtube', 'channel', 'content creator'],
      preset: `
DESIGN SYSTEM — Creator / Dark Media (black, vivid accent) :
• Hero: TYPO-GIANT — black background, Inter 900 text-8xl heading in a red→orange gradient, gray subheading, featured thumbnail below
• Background: #0a0a0a · Accent: #ef4444 (YouTube-like red) · Secondary: #f97316
• Surfaces: bg-[#161616] border border-white/10 rounded-xl
• Text: text-white Inter 900 headings, text-gray-400 body
• Episode grid: thumbnail + title + date, red "New" badge
• Nav: black background, red logo, red "Subscribe" CTA
• Photos: https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=1920&h=1080&fit=crop | https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=800&h=600&fit=crop`,
    },
  ],

  // ╔══════════════════════════════════════════════════════════════════════════╗
  // ║  FALLBACK — Generic Landing Page                                         ║
  // ╚══════════════════════════════════════════════════════════════════════════╝

  landing: [
    {
      id: 'violet-startup',
      keywords: [],
      preset: `
DESIGN SYSTEM — Generic Landing Page (dark violet/pink, conversion) :
• Hero: CENTERED — "✦ New" badge → violet→pink gradient heading text-5xl → CTA → key figures
• Background: #0f0f13 · Accent: gradient #7c3aed→#ec4899 · Secondary: #f59e0b
• Surfaces: bg-white/5 border border-white/10 rounded-2xl backdrop-blur
• Text: text-white Inter 800 headings, text-gray-300 body
• Photos: https://images.unsplash.com/photo-1551434678-e076c223a692?w=1920&h=1080&fit=crop | https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=800&fit=crop`,
    },
  ],
}

// ─── Industry detection + keyword scoring ─────────────────────────────────────

const INDUSTRY_MAP: Array<{ keys: string[]; category: string }> = [
  { keys: ['restaurant', 'gastronomique', 'brasserie', 'bistro', 'bistrot', 'food', 'cafe', 'traiteur', 'catering', 'hotel', 'hôtel', 'diner', 'steakhouse', 'pizzeria', 'eatery'],       category: 'food_fine' },
  { keys: ['bakery', 'boulangerie', 'pâtisserie', 'patisserie', 'pastry', 'bread', 'cupcake', 'donut', 'croissant'],                                                                    category: 'bakery' },
  { keys: ['bar', 'cocktail', 'nightclub', 'club', 'concert', 'festival', 'events', 'événementiel', 'mariage', 'wedding', 'nightlife', 'event planner'],                    category: 'events' },
  { keys: ['finance', 'fintech', 'banque', 'bank', 'assurance', 'insurance', 'comptable', 'audit', 'trading', 'investissement', 'accounting', 'accountant', 'cpa', 'tax', 'investing', 'wealth'],              category: 'finance' },
  { keys: ['avocat', 'notaire', 'legal', 'juridique', 'droit', 'law', 'lawyer', 'attorney', 'law firm', 'notary'],                                                                       category: 'legal' },
  { keys: ['médecin', 'clinique', 'clinic', 'hospital', 'dental', 'dentiste', 'pharmacie', 'medical', 'santé', 'health', 'kiné', 'ostéo', 'doctor', 'dentist', 'pharmacy', 'chiropractor', 'physical therapy', 'pediatric'],    category: 'medical' },
  { keys: ['spa', 'wellness', 'yoga', 'massage', 'bien-être', 'beauty', 'beauté', 'coiffeur', 'barbershop', 'salon', 'hair', 'barber', 'nail', 'skincare', 'pilates', 'med spa'],                        category: 'wellness' },
  { keys: ['shop', 'store', 'boutique', 'ecommerce', 'retail', 'mode', 'fashion', 'luxe', 'jewelry', 'bijoux', 'clothing', 'apparel', 'luxury', 'furniture', 'home decor'],                              category: 'retail' },
  { keys: ['immobilier', 'realestate', 'architecte', 'architecture', 'agence immobilière', 'promoteur', 'real estate', 'realtor', 'architect', 'property', 'homes for sale'],                                     category: 'realestate' },
  { keys: ['saas', 'tech', 'app', 'api', 'developer', 'startup', 'digital', 'agence web', 'agence digitale', 'software', 'digital agency', 'web agency'],                                category: 'tech' },
  { keys: ['portfolio', 'creative', 'créatif', 'designer', 'photographe', 'artiste', 'photographer', 'artist', 'illustrator'],                                                        category: 'creative' },
  { keys: ['agriculture', 'ferme', 'farm', 'vigne', 'vignoble', 'wine', 'producteur', 'bio', 'vineyard', 'winery', 'organic', 'ranch'],                                                category: 'agriculture' },
  { keys: ['éducation', 'education', 'école', 'school', 'université', 'formation', 'e-learning', 'college', 'university', 'academy', 'tutoring', 'online course'],                                            category: 'education' },
  { keys: ['défense', 'defense', 'cybersécurité', 'cybersecurity', 'sécurité', 'security', 'militaire'],                                     category: 'defense' },
  { keys: ['construction', 'btp', 'bâtiment', 'artisan', 'travaux', 'rénovation', 'garage', 'mécanique', 'intérieur', 'contractor', 'roofing', 'plumbing', 'plumber', 'electrician', 'hvac', 'remodel', 'renovation', 'handyman', 'landscaping'],                       category: 'construction' },
  { keys: ['auto', 'automobile', 'voiture', 'moto', 'concession', 'garage', 'automotive', 'car dealer', 'dealership', 'auto repair', 'mechanic'],                                                   category: 'automotive' },
  { keys: ['voyage', 'travel', 'tourisme', 'tourism', 'hôtel', 'hotel', 'aventure', 'outdoor', 'tour', 'vacation', 'adventure', 'resort'],                                              category: 'travel' },
  { keys: ['ong', 'ngo', 'association', 'fondation', 'mairie', 'commune', 'solidarité', 'charity', 'nonprofit', 'non-profit', 'foundation', 'city hall', 'volunteer'],                                          category: 'ngo' },
  { keys: ['blog', 'magazine', 'média', 'media', 'podcast', 'streaming', 'creator', 'youtube', 'newsletter', 'news'],                                                         category: 'media' },
]

export function getDesignPreset(siteType?: string, userMessage?: string): string {
  const combined = ((siteType || '') + ' ' + (userMessage || '')).toLowerCase()

  let category = 'landing'
  let bestMatchCount = 0
  for (const { keys, category: cat } of INDUSTRY_MAP) {
    const count = keys.reduce((n, k) => n + (combined.includes(k) ? 1 : 0), 0)
    if (count > bestMatchCount) { bestMatchCount = count; category = cat }
  }

  const variants = DESIGN_VARIANTS[category] ?? DESIGN_VARIANTS.landing
  if (variants.length === 1) return variants[0].preset

  let best = variants[0]
  let bestScore = 0
  for (const v of variants) {
    const score = v.keywords.reduce((n, kw) => n + (combined.includes(kw) ? 1 : 0), 0)
    if (score > bestScore) { bestScore = score; best = v }
  }
  return best.preset
}

/** Alias used by sequential generation pipeline */
export function getDesignPresetForManifest(siteType?: string, userMessage?: string): string {
  return getDesignPreset(siteType, userMessage)
}
