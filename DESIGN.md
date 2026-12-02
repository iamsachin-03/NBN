# Design system — Mithila / North Bihar theme

North Bihar Now uses a **Mithila-inspired palette**: crimson red, saffron, gold, indigo, and cream parchment backgrounds.

## Colors

| Token | Hex | Use |
|-------|-----|-----|
| `brand` | `#C41E3A` | Logo, nav active, CTAs, ticker, prices |
| `brand-dark` | `#9B1830` | Button hover |
| `brand-light` | `#FCE8EC` | Subtle hover / outline buttons |
| `mithila-cream` | `#FDF6E3` | Page background |
| `mithila-parchment` | `#FAF7F2` | Nav bar tint |
| `mithila-saffron` | `#EA580C` | Accents, ads |
| `mithila-gold` | `#D97706` | Borders, footer headings |
| `mithila-indigo` | `#312E81` | Hero gradients |
| `mithila-deep` | `#7F1D1D` | Footer, deep accents |
| `mithila-earth` | `#78350F` | Body headings |

## Tailwind usage

```tsx
<button className="btn-brand">Subscribe</button>
<button className="btn-brand-outline">Contact</button>
<a className="link-brand">Read more</a>
<div className="card-surface p-4">...</div>
<input className="input-brand w-full" />
```

## Utilities (`globals.css`)

- `mithila-stripe` — colored top border on header
- `mithila-pattern` — Madhubani dot overlay on heroes
- `bg-hero-mithila` — indigo → crimson → saffron gradient

## Files

- `web/tailwind.config.ts` — color tokens
- `web/src/app/globals.css` — CSS variables + component classes
