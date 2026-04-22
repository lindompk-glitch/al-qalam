# Design Brief — Al Qalam

## Purpose & Tone
Islamic Quran reading app: reverent, contemplative, typography-forward. Minimize decoration; maximize presence through whitespace and intentional composition. Devotional audience demands visual clarity and respect for sacred text.

## Differentiation
Serif typography paired with Arabic reading interface. Warm green + gold palette inspired by Islamic traditions. Dark-first design optimized for extended reading comfort. Geometric compass rose for Qibla navigation.

## Color Palette

| Name | Light OKLCH | Dark OKLCH | Usage |
|------|-------------|-----------|-------|
| Primary (Green) | `0.48 0.12 142` | `0.65 0.12 142` | Interactive elements, links, active states |
| Accent (Gold) | `0.72 0.15 70` | `0.78 0.15 70` | Highlights, emphasis, callouts |
| Background | `0.98 0 0` | `0.12 0 0` | Page background |
| Card | `0.94 0 0` | `0.16 0 0` | Elevated surfaces, reading zones |
| Foreground | `0.15 0 0` | `0.92 0 0` | Body text, primary content |
| Muted | `0.88 0 0` | `0.18 0 0` | Secondary text, borders, inactive states |

## Typography
- **Display**: Fraunces (editorial serif, chapter titles, emphasis)
- **Body**: Lora (warm serif, comfortable for reading, verse text and UI copy)
- **Mono**: GeistMono (verse numbers, timestamps, metadata)

## Elevation & Depth
Minimal shadows; elevation via subtle 1px borders (`border-muted`). Cards lift with `bg-card` on `bg-background`. Header/footer use `border-t` and `border-b` for visual separation.

## Structural Zones
- **Header**: App title + icon, `bg-card`, `border-b`, minimal padding
- **Content**: Centered reading area (max-width 54rem), generous vertical whitespace
- **Navigation**: Bottom bar with 3 sections (Quran, Qibla, Settings), `bg-card`, `border-t`, equal width buttons

## Spacing & Rhythm
Vertical scale: 4px, 8px, 12px, 16px, 24px, 32px. Prefer generous whitespace around text blocks. Text indentation for verse numbers (4px). Padding inside cards: 16px–24px.

## Component Patterns
Buttons: filled primary, outline secondary, ghost tertiary. Reading zone: left-aligned Arabic with right-aligned English translation below. Compass: circular SVG with cardinal directions and bearing needle. Verse list: minimal row styling, subtle hover state (`bg-muted/40`).

## Motion
Smooth transitions (0.3s cubic-bezier) for all interactive elements. No bouncy or entrance animations. State changes fade smoothly. Compass needle rotates with bearing changes.

## Constraints
No gradients except chart colors. No rounded corners >12px. Serif fonts required for authenticity. Dark mode as default for reading comfort; light mode available. High contrast for accessibility (AA+).

## Signature Detail
Geometric compass rose in Qibla section: circular grid with cardinal directions and bearing needle. Embodies Islamic directional tradition and spatial awareness.
