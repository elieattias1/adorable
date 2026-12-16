import type Anthropic from '@anthropic-ai/sdk'
import type { SiteManifest, SectionSpec } from './types'

// ─── Tool schemas ──────────────────────────────────────────────────────────────

export const MANIFEST_TOOL: Anthropic.Tool = {
  name: 'create_manifest',
  description: 'Creates the complete design manifest and ordered section plan for the site.',
  input_schema: {
    type: 'object' as const,
    properties: {
      businessName: { type: 'string' },
      industry:     { type: 'string' },
      design: {
        type: 'object' as const,
        properties: {
          mode:        { type: 'string', enum: ['dark', 'light'] },
          bg:          { type: 'string', description: 'CSS hex — page background' },
          surface:     { type: 'string', description: 'CSS hex — card/panel background' },
          accent:      { type: 'string', description: 'CSS hex — primary CTA color' },
          accentHover: { type: 'string', description: 'CSS hex — hover state of accent' },
          headingText: { type: 'string', description: 'CSS hex — heading text color' },
          bodyText:    { type: 'string', description: 'CSS hex — body text color' },
          mutedText:   { type: 'string', description: 'CSS hex — secondary/muted text' },
          border:      { type: 'string', description: 'Tailwind border class, e.g. border-white/10' },
          headingFont: { type: 'string', enum: ['Playfair Display', 'Inter'] },
          radius:      { type: 'string', description: 'Tailwind radius class, e.g. rounded-2xl' },
          tone:        { type: 'string', description: '3 adjectives describing the visual style' },
        },
        required: ['mode','bg','surface','accent','accentHover','headingText','bodyText','mutedText','border','headingFont','radius','tone'],
      },
      sections: {
        type: 'array' as const,
        description: 'Ordered list of sections. Typically starts with NavSection and ends with FooterSection, but omit them if the design concept calls for a full-screen or immersive layout with no traditional nav. 5-8 total.',
        items: {
          type: 'object' as const,
          properties: {
            id:        { type: 'string' },
            component: { type: 'string', description: 'PascalCase component name, e.g. HeroSection' },
            spec:      { type: 'string', description: '1-2 sentences: layout, content, and purpose of this section' },
          },
          required: ['id', 'component', 'spec'],
        },
      },
      unsplashUrls: {
        type: 'array' as const,
        description: 'List of Unsplash URLs to use across all sections',
        items: { type: 'string' },
      },
    },
    required: ['businessName', 'industry', 'design', 'sections', 'unsplashUrls'],
  },
}

export const SECTION_TOOL: Anthropic.Tool = {
  name: 'write_section',
  description: 'Writes a single React section component.',
  input_schema: {
    type: 'object' as const,
    properties: {
      code: { type: 'string', description: 'Complete React component code for this section only.' },
    },
    required: ['code'],
  },
}

// ─── Prompts ───────────────────────────────────────────────────────────────────

export function buildManifestPrompt(designPreset: string, templateContext = ''): string {
  return `You are an expert website designer. You analyze a request and produce a complete manifest.

${designPreset}
${templateContext}
RULES:
- businessName: extract or infer the exact business name from the request
- industry: short category in English (restaurant, saas, medical, etc.)
- design: follow the design system values above STRICTLY — colors, typography, radius
- tone: 3 adjectives that precisely describe the visual style (e.g. "luxurious, warm, gourmet")
- sections: 5 to 8 sections suited to the type of business
  → NavSection first and FooterSection last in most cases
  → For immersive / full-screen / TYPO-GIANT designs, you may skip the classic nav and use a different approach (floating logo, sidebar, etc.)
  → spec: precisely describe the layout (SPLIT/FULLSCREEN/EDITORIAL/BENTO/TYPO-GIANT), the content and the goal; write specs in English
  → Pick the most relevant sections for THIS business — not a generic list
- unsplashUrls: use the validated URLs from the design system above

Call create_manifest with the complete manifest.`
}

export function buildSectionPrompt(
  manifest:        SiteManifest,
  section:         SectionSpec,
  previousCode:    string,
  formEndpoint:    string | null,
  syntaxError?:    string | null,
  shopEndpoint?:   string | null,
  shopSiteId?:     string | null,
): string {
  const d    = manifest.design
  const urls = manifest.unsplashUrls ?? []
  const photosLine = urls.length > 0 ? `Unsplash photos: ${urls.join(' | ')}` : ''

  // Extract top-level variable names already declared in previous sections
  const declaredNames: string[] = []
  if (previousCode) {
    const m = previousCode.matchAll(/^(?:const|let|var)\s+(\w+)\s*=/gm)
    for (const match of m) declaredNames.push(match[1])
  }

  return `You are a React/Tailwind expert. You write ONE SINGLE section: ${section.component}.
All visible copy must be in natural American English (US formats: $ prices, US phone numbers and addresses) unless the spec explicitly asks for another language.

━━ DESIGN SYSTEM (never deviate from these values) ━━
Mode          : ${d.mode}
Page bg       : ${d.bg}
Surface bg    : ${d.surface}
Accent        : ${d.accent}  (hover: ${d.accentHover})
Heading text  : ${d.headingText}
Body text     : ${d.bodyText}
Muted text    : ${d.mutedText}
Borders       : ${d.border}
Heading font  : ${d.headingFont}
Body font     : Inter
Border radius : ${d.radius}
Visual tone   : ${d.tone}
${photosLine}

━━ SITE ━━
Business : ${manifest.businessName}
Industry : ${manifest.industry}

━━ SPEC FOR THIS SECTION ━━
${section.spec}

${previousCode ? `━━ SECTIONS ALREADY WRITTEN (match their style exactly — same hex colors, same spacing, same consistency) ━━
\`\`\`tsx
${previousCode}
\`\`\`` : ''}

${formEndpoint && (section.id === 'contact' || section.id === 'reservation' || section.id === 'booking') ? `━━ FORM ━━
Use exactly: fetch('${formEndpoint}', { method: 'POST', ... })` : ''}


${shopEndpoint && shopSiteId && (section.id === 'shop' || section.id === 'boutique' || section.id === 'commandes' || section.component?.toLowerCase().includes('shop')) ? `━━ ONLINE SHOP (pay-at-pickup) ━━
Load the products from the DB on mount:
  fetch('${shopEndpoint}/products?siteId=${shopSiteId}').then(r=>r.json()).then(d=>setProducts(d.products??[]))

Cart: const [cart, setCart] = useState({})  // { [productId]: quantity }

Checkout (online payment via Stripe):
  const res = await fetch('${shopEndpoint}/shop/checkout', {
    method: 'POST', headers: {'Content-Type':'application/json'},
    body: JSON.stringify({ site_id:'${shopSiteId}', customer_name, customer_email, customer_phone, note, pickup_at, items })
  })
  const data = await res.json()
  if (data.checkoutUrl) {
    window.location.href = data.checkoutUrl  // ← redirect to Stripe Checkout
  } else if (data.error) {
    setError(data.error)
  }

Display:
- Product grid: photo, name, price, "+" button
- ⚠️ PRICES ARE IN CENTS: always display "$" + (product.price / 100).toFixed(2)  — DO NOT display product.price directly
- ⚠️ DYNAMIC PHOTOS: ALWAYS use product.photo_url for the image — NEVER hardcode image URLs, NEVER invent hardcoded products in the code. Products come ONLY from the fetch. If product.photo_url is null, show product.emoji ?? "🛍" in a colored div instead
- ⚠️ NO hardcoded product array in the code — the products[] state is filled ONLY by the API fetch
- Floating cart badge (total + "Order" button)
- Order modal: Name*, Email*, Phone (optional), Note (optional), Pickup date & time* (REQUIRED — input type="datetime-local", min = now)
- Validation: block submission if pickup_at is empty — show "Please choose a pickup time"
- "Pay" button: show a spinner during the request (setLoading(true) / setLoading(false) on error)
- Success (if checkoutUrl is missing): "✅ Order placed! Pickup scheduled for [formatted date]."
- If there are no products: "Menu coming soon"` : ''}

━━ ABSOLUTE RULES ━━
1. Export ONLY: export function ${section.component}() { ... }
2. NO default export — NO other exports
3. Allowed imports: import { useState, useEffect, useRef } from 'react' and/or import { IconName } from 'lucide-react'
4. Tailwind only for styling (arbitrary values allowed, e.g. bg-[${d.bg}])
5. Max 180 lines — use inline arrays for repeated data
6. 100% realistic content specific to ${manifest.businessName} — never Lorem Ipsum
7. Testimonial avatars: https://i.pravatar.cc/80?img=[1-70]
8. Spacious sections: py-20 minimum
9. Responsive: 1 column on mobile, 2-3 columns on desktop
10. APOSTROPHES: in JSX text, write apostrophes directly (Joe's Diner, don't) — NEVER \\' — in JS strings use backticks \`Joe's Diner\` or double quotes "don't" — NEVER single quotes around text that contains an apostrophe
11. PLAIN JAVASCRIPT — NO TypeScript: no type annotations (param: string), no interfaces, no generics (useState<T>), no "as Type", no "?: " — the compiler is Babel React-only, TypeScript breaks compilation
${declaredNames.length > 0 ? `12. FORBIDDEN VARIABLES — already declared in previous sections, DO NOT redeclare with const/let/var: ${declaredNames.join(', ')}` : ''}

${syntaxError ? `━━ SYNTAX ERROR TO FIX (previous attempt rejected) ━━
${syntaxError}

⚠️  The code above was REJECTED by the parser. Rewrite ${section.component} and fix this error.
Common causes: apostrophes inside single-quoted strings (use backticks \`...\` or double quotes — NEVER \\'), missing commas, unclosed JSX.
` : ''}Call write_section with the complete code for ${section.component}.`
}

// ─── Section assembler ────────────────────────────────────────────────────────
// Merges individual section components into a single valid App.tsx

export function assembleSections(
  completedSections: Array<{ component: string; code: string }>,
): string {
  if (completedSections.length === 0) return ''

  const reactNames  = new Set<string>()
  const lucideNames = new Set<string>()
  const codeBlocks: string[] = []

  for (const { code } of completedSections) {
    const lines = code.split('\n')
    const body: string[] = []

    for (const line of lines) {
      const t = line.trim()
      if (t.startsWith('import') && (t.includes("'react'") || t.includes('"react"'))) {
        const m = t.match(/\{([^}]+)\}/)
        if (m) m[1].split(',').forEach(s => reactNames.add(s.trim()))
      } else if (t.startsWith('import') && t.includes('lucide')) {
        const m = t.match(/\{([^}]+)\}/)
        if (m) m[1].split(',').forEach(s => lucideNames.add(s.trim()))
      } else if (t === '') {
        if (body.length > 0 && body[body.length - 1] !== '') body.push('')
      } else {
        body.push(line.replace(/^export\s+(function|const)\s+/, '$1 '))
      }
    }
    codeBlocks.push(body.join('\n').trimEnd())
  }

  const imports: string[] = []
  if (reactNames.size  > 0) imports.push(`import { ${[...reactNames].join(', ')} } from 'react'`)
  if (lucideNames.size > 0) imports.push(`import { ${[...lucideNames].join(', ')} } from 'lucide-react'`)

  const appBody = completedSections.map(s => `      <${s.component} />`).join('\n')

  return [
    ...imports,
    '',
    codeBlocks.join('\n\n'),
    '',
    'export default function App() {',
    '  return (',
    '    <div>',
    appBody,
    '    </div>',
    '  )',
    '}',
  ].join('\n')
}
