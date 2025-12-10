# AI Menu Agent - Design Guidelines

## Design Approach

**Hybrid Reference Strategy**: Drawing from food delivery leaders (UberEats, DoorDash) for menu presentation combined with modern AI chat interfaces (ChatGPT, Claude) for the agent experience. This balances appetizing food showcase with intuitive conversational UI.

## Core Design Elements

### Typography
- **Primary Font**: Inter (Google Fonts) - clean, highly readable on mobile
- **Hierarchy**:
  - Restaurant names: text-2xl to text-3xl, font-bold
  - Section headers: text-xl, font-semibold
  - Menu items: text-base, font-medium
  - Prices: text-lg, font-bold
  - Descriptions: text-sm, font-normal
  - Chat messages: text-base, font-normal

### Layout System
**Spacing Units**: Tailwind 2, 4, 6, 8, 12, 16 for consistency
- Mobile padding: px-4, py-6
- Desktop padding: px-6, py-8
- Card spacing: gap-4 to gap-6
- Section spacing: mb-8 to mb-12

### Icons
**Heroicons** (outline and solid variants) via CDN for navigation, categories, dietary tags, and UI controls

## Page-Specific Designs

### 1. Restaurant Landing Page (QR Entry Point)
**Layout**: Single column, mobile-optimized
- **Hero Section** (70vh): Full-width restaurant photo with overlay
  - Restaurant name and cuisine type centered
  - Two prominent CTA buttons stacked vertically with blurred backgrounds:
    - "Browse Menu" (primary)
    - "Ask AI Agent" (secondary with sparkle icon)
- **Quick Info Bar**: Restaurant hours, location, phone in compact grid (3 columns on mobile, stays 3 on desktop)
- **Featured Items Preview**: 2-column grid showcasing 4-6 signature dishes with images
- **Footer**: Minimal with "Powered by AI Menu Agent" link

### 2. Standard Menu View
**Layout**: Infinite scroll, category-based
- **Sticky Header**: Restaurant name, back button, cart icon (if ordering enabled)
- **Category Tabs**: Horizontal scroll pills (Appetizers, Mains, Desserts, Drinks)
- **Menu Items**: Single column cards
  - Food image (16:9 ratio) with fallback gradient if missing
  - Item name, price, description
  - Dietary tags (icons: vegetarian, vegan, gluten-free, spicy) in horizontal row
  - Touch-friendly tap area (min 44px height)
- **Category Headers**: Sticky on scroll with subtle divider

### 3. AI Agent Chat Interface
**Layout**: Chat-based, full viewport
- **Header**: Restaurant context chip, "AI Menu Assistant" title, close/minimize button
- **Chat Area**: 
  - Scrollable message container (flex-1)
  - User messages: Right-aligned, max-w-[85%]
  - AI messages: Left-aligned, max-w-[85%], includes avatar icon
  - Quick action chips below AI messages: "Tell me more", "Dietary options", "What's popular"
- **Input Area**: Fixed bottom
  - Text input with rounded-full design
  - Send button with icon
  - Microphone icon (future voice input)
  - Safe area padding for mobile keyboards

### 4. Global Agent Mode (Home)
**Layout**: Welcome + Quick Access
- **Hero**: 50vh with gradient background
  - Large heading: "Your AI Menu Assistant"
  - Subheading: "Get personalized recommendations across all our partner restaurants"
  - Search/chat input prominently centered
- **Restaurant Grid**: 2-column on mobile, 3-column on tablet, 4-column on desktop
  - Restaurant cards with thumbnail, name, cuisine type, rating
  - CTA: "Chat about menu"

### 5. Admin Dashboard
**Layout**: Sidebar + Content Area
- **Sidebar**: Collapsible on mobile (hamburger), always visible on desktop
  - Navigation items: Dashboard, Menu Items, Categories, Settings
  - Restaurant switcher dropdown at top
- **Content**: 
  - Stats cards: 4-column grid on desktop, 2-column on mobile
  - Data tables: Responsive with horizontal scroll on mobile
  - Forms: Single column, max-w-2xl, generous spacing

## Component Library

### Cards
- Menu item cards: p-4, rounded-lg, shadow-sm, hover:shadow-md transition
- Restaurant cards: Vertical layout with image-first design
- Stat cards: Centered text, large numbers, icon accent

### Buttons
- Primary: rounded-full, px-6, py-3, font-semibold
- Secondary: outline variant with same dimensions
- Icon buttons: w-10 h-10, rounded-full, centered icon
- Pill buttons: Horizontal scroll container, nowrap

### Forms
- Input fields: rounded-lg, px-4, py-3, border, focus:ring treatment
- Labels: text-sm, font-medium, mb-2
- Error states: text-red-600, text-sm below input

### Navigation
- Bottom navigation bar on mobile (4-5 items max)
- Top header with back/home/cart icons
- Breadcrumbs on desktop for admin

## Images Strategy

### Required Images:
1. **Restaurant Hero Images**: Full-width, high-quality photos of restaurant ambiance or signature dishes
2. **Menu Item Photos**: 16:9 ratio, appetizing food photography for each menu item
3. **Restaurant Thumbnails**: Square crops for grid views and cards
4. **AI Assistant Avatar**: Simple icon/illustration representing the AI agent

### Image Placement:
- Restaurant landing: Large hero (70vh) with overlay
- Standard menu: Thumbnail with each menu item (aspect-ratio-[16/9])
- Global mode: Restaurant grid thumbnails (aspect-ratio-square)
- Admin: Optional item photos in table rows

### Fallbacks:
- Gradient placeholders with restaurant/category icon when images unavailable
- Consistent aspect ratios maintained with object-cover

## Mobile-First Priorities

1. **Touch Targets**: Minimum 44px height for all interactive elements
2. **Thumb Zones**: Primary actions in easy-to-reach bottom third
3. **Readable Text**: Minimum 16px base font size to prevent zoom
4. **One Column**: Default to single column, only use multi-column on tablet+
5. **Fast Loading**: Lazy load images, optimize for 3G networks
6. **Bottom Navigation**: Fixed bottom nav for key actions on mobile

## Animations

**Minimal and Purposeful**:
- Page transitions: Simple fade (200ms)
- Chat messages: Slide-up entrance (150ms)
- Button interactions: Native browser states only
- Loading states: Subtle pulse on skeleton screens
- NO scroll-triggered animations or parallax effects