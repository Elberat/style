# Design Guidelines: Fashion Outfit Generator PWA

## Design Approach
**Reference-Based: Instagram + Tinder + Pinterest Hybrid**
- Instagram's visual grid for wardrobe/history
- Tinder's card-based decision interface for outfit viewing
- Pinterest's image-first, mobile-optimized layouts
- Focus on touch-friendly, gesture-driven interactions for mobile PWA

## Typography System
- **Primary Font**: Inter (Google Fonts) - clean, modern sans-serif
- **Hierarchy**:
  - Page titles: 2xl font, bold (32px)
  - Section headers: xl font, semibold (24px)
  - Card titles: base font, medium (16px)
  - Body text: sm font, regular (14px)
  - Labels/chips: xs font, medium (12px)

## Spacing System
**Tailwind units: 2, 4, 6, 8, 12, 16**
- Component padding: p-4
- Section spacing: py-8 or py-12
- Card gaps: gap-4
- Button padding: px-6 py-3
- Tight spacing for chips: gap-2

## Core Layout Patterns

### Login/Register Page
- Full-height centered layout (min-h-screen flex items-center justify-center)
- Single-column form with max-w-md
- Large app logo/icon at top (h-16 w-16)
- Input fields with generous spacing (mb-4)
- Full-width primary button
- Secondary links below (text-sm)

### Dashboard
- Fixed header with greeting and user avatar (h-16, px-4)
- Hero action area: large "Generate New Outfit" button (h-24, rounded-2xl)
- Quick settings recap cards (2-column grid on mobile: grid-cols-2 gap-4)
- Recent history preview (horizontal scroll: flex overflow-x-auto gap-4)
- Bottom navigation bar (h-16, fixed bottom)

### Wardrobe Grid
- Masonry-style grid: grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4
- Each clothing card: aspect-square, rounded-xl
- Image fills card completely
- Overlay on hover/tap with item details and delete icon
- Floating "+" FAB (fixed bottom-right, h-14 w-14, rounded-full)

### Generate Settings Page
- Vertical flow with section groups
- Section headers with mb-4
- **Mood Selection**: 2x2 grid of large tap targets (grid-cols-2 gap-4, h-24 each)
- **Color Preferences**: Horizontal scrollable chips (flex overflow-x-auto gap-2, h-12 w-12 circles)
- **Weather**: 2x2 grid similar to mood (grid-cols-2 gap-4)
- Sticky bottom CTA: "Create Outfit" button (h-14, w-full)

### Outfit View (Main Feature)
- Card-based layout centered on screen
- **Top Item Card**: aspect-square, rounded-2xl, mb-4
- **Bottom Item Card**: aspect-square, rounded-2xl
- Item type labels overlay bottom of each card (px-3 py-1, rounded-full)
- **Action Bar** below cards:
  - 4 circular buttons in row (flex justify-between, h-14 w-14 each)
  - Icons: thumbs-up, thumbs-down, refresh-alt, dice
  - Large tap targets with icon-only design
- **Replace Modal**: Horizontal scrollable alternatives (h-32 cards)

### History Grid
- Same grid pattern as wardrobe (grid-cols-2 gap-4)
- Each outfit card shows mini preview: top + bottom stacked
- Timestamp overlay (text-xs)
- Tap to view full outfit

## Component Library

### Cards
- Base: rounded-xl, overflow-hidden
- Shadow: subtle elevation (shadow-md)
- Images: object-cover, w-full h-full
- Padding for content: p-4

### Buttons
- Primary: h-12, rounded-xl, font-medium, px-6
- Secondary: h-12, rounded-xl, font-medium, px-6 (outlined variant)
- Icon-only: h-14 w-14, rounded-full, centered icon
- Chip/Tag: h-10, px-4, rounded-full, text-sm

### Input Fields
- Height: h-12
- Rounded: rounded-lg
- Padding: px-4
- Full-width in forms

### Chips (Color/Settings)
- Circular for colors: h-12 w-12, rounded-full, border-2 when selected
- Rounded rectangles for text: h-10, px-4, rounded-full

### Navigation
- Bottom nav: 4-5 icons, h-16, fixed bottom-0
- Icon size: h-6 w-6
- Active state: different styling

## Images

### Hero/Brand Imagery
- No traditional hero section
- **Dashboard**: Small illustrative icon above "Generate" button (h-32 w-32)
- **Empty States**: Centered illustrations for empty wardrobe/history (h-48)

### User-Generated Content
- **Wardrobe items**: User-uploaded clothing photos fill entire card
- **Outfit cards**: Two images stacked vertically, each taking 40% viewport height
- **History thumbnails**: Composite mini-view showing both items

### Placeholders
- Empty image slots: dashed border, centered upload icon
- Skeleton loaders: animated gradient for loading states

## Responsive Behavior
- Mobile-first: single column, full-width components
- Tablet (md:): 2-3 column grids where applicable
- Desktop (lg:): max-w-5xl container centered, 3-4 column grids

## Interaction Patterns
- **Swipe gestures**: Left/right on outfit cards for like/dislike
- **Long press**: On wardrobe items to delete
- **Pull to refresh**: On grids
- **Tap feedback**: Scale animation (scale-95) on buttons
- **Loading states**: Skeleton screens for async operations
- **Transitions**: Fast, subtle (transition-all duration-200)

## PWA-Specific Elements
- **Install prompt**: Banner at top when available (h-12, rounded-b-xl)
- **Offline indicator**: Small toast notification
- **Add to wardrobe**: Camera integration directly from button

**Design Principle**: Touch-first, visual-heavy, decision-focused interface optimized for rapid outfit generation and wardrobe management on mobile devices.