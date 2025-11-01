# Design Guidelines: MIB - Assistência Psicológica Virtual

## Design Approach

**Selected Approach:** Design System - Material Design 3
**Justification:** Mental health applications require trust, stability, and familiarity. Material Design 3 provides accessible components, clear hierarchy, and proven patterns for chat interfaces. The system's emphasis on readability and soft, rounded corners creates a welcoming atmosphere essential for psychological support.

**Key Design Principles:**
- Safety and Trust: Clear navigation, predictable interactions, no surprises
- Emotional Comfort: Soft shapes, generous spacing, calm visual rhythm
- Clarity: High readability, obvious affordances, minimal cognitive load
- Accessibility: WCAG AA compliance throughout, inclusive design

---

## Typography System

**Font Family:** 
- Primary: 'Inter' via Google Fonts
- Fallback: system-ui, -apple-system, sans-serif

**Type Scale:**
- Display (Chat headers): 2rem (32px), font-weight: 600
- Headline (Section titles): 1.5rem (24px), font-weight: 600
- Title (Card headers): 1.25rem (20px), font-weight: 500
- Body Large (Chat messages): 1rem (16px), font-weight: 400, line-height: 1.6
- Body (UI text): 0.875rem (14px), font-weight: 400, line-height: 1.5
- Caption (Timestamps, metadata): 0.75rem (12px), font-weight: 400

**Hierarchy Application:**
- Chat interface: Body Large for messages, Caption for timestamps
- Sidebar: Title for mode labels, Body for navigation items
- Support section: Headline for main title, Title for resource cards

---

## Layout System

**Spacing Primitives:** Tailwind units of 2, 4, 8, 12, 16
- Micro spacing (gaps, padding): p-2, p-4, gap-2
- Component spacing: p-4, p-8, m-4, m-8
- Section spacing: p-12, p-16, my-12, my-16

**Grid Structure:**
- Desktop: Sidebar (280px fixed) + Main content (flex-1)
- Tablet: Collapsible sidebar (overlay) + Main content (full width)
- Mobile: Bottom navigation bar + Main content (full width)

**Container Patterns:**
- Chat container: max-w-4xl mx-auto (centered, readable width)
- Sidebar: Fixed width, full height, overflow-y-auto
- Message bubbles: max-w-2xl for optimal reading

---

## Component Library

### 1. Core Layout Components

**Sidebar Navigation**
- Fixed left sidebar (desktop): w-72 (280px), full height
- Sections: Profile summary at top, mode switcher (MIB Chat / Estrelas Pontilhadas), resources list
- Mobile: Slide-out drawer triggered by hamburger menu
- Padding: p-4 for overall, p-2 between nav items
- Border: Right border separator (subtle)

**Main Chat Container**
- Centered layout: max-w-4xl mx-auto px-4
- Full height layout with fixed header and input at bottom
- Scrollable message area in middle
- Padding: p-4 for messages area

**Top Header Bar**
- Fixed position at top
- Height: h-16 (64px)
- Content: Mode indicator (left), Settings/Menu (right)
- Shadow: Subtle elevation shadow
- Padding: px-6

### 2. Chat Interface Components

**Message Bubbles**
- User messages: Aligned right, rounded-2xl, p-4, max-w-lg
- MIB messages: Aligned left, rounded-2xl, p-4, max-w-lg
- Avatar: Circle (40px), positioned at top of bubble
- Timestamp: Caption text, mt-1, opacity-70

**Chat Input Area**
- Fixed at bottom: sticky bottom-0
- Height: Auto-expanding textarea (min-h-12, max-h-32)
- Components: Textarea + Send button (icon)
- Padding: p-4 container, p-3 textarea
- Border: Top border separator

**Message List**
- Vertical stack with gap-4 between messages
- Padding: pb-24 (space for fixed input)
- Auto-scroll to latest message
- Date separators: Centered, Caption text, my-8

### 3. Estrelas Pontilhadas (Message-in-a-Bottle) Components

**Message Card (Received)**
- Card with soft rounded corners: rounded-2xl
- Padding: p-6
- Layout: Message text + Metadata footer
- Max width: max-w-2xl
- Shadow: Subtle elevation
- Margin: mb-4 between cards

**Send Message Interface**
- Textarea with placeholder: "Envie sua mensagem ao mar..."
- Height: min-h-32
- Send button: Primary action button
- Helper text: Caption below explaining anonymous nature
- Padding: p-6 container

**Bottle Icon/Animation**
- Decorative element above send button
- Size: 48px x 48px
- Simple wave animation on send (optional, subtle)

### 4. Support/Resources Section

**Resource Cards Grid**
- Grid layout: grid-cols-1 md:grid-cols-2 gap-4
- Card structure: Icon + Title + Description + Action link
- Padding: p-6 per card
- Border: Rounded-xl with subtle border

**Emergency Contact Card**
- Prominent positioning at top
- High contrast treatment (without color specification)
- Phone number (CVV 188): Display text size, font-weight: 700
- Icon: Phone with emphasis
- Padding: p-8

**BMO Character Info**
- Small card or section with character illustration placeholder
- Text: Body size, describing BMO's supportive nature
- Rounded corners: rounded-2xl
- Padding: p-6

### 5. UI Elements

**Buttons**
- Primary: rounded-lg, px-6 py-3, font-weight: 500
- Secondary: rounded-lg, px-6 py-3, font-weight: 400, border
- Icon buttons: rounded-full, p-3 (48x48 touchable area)
- Text links: underline on hover, font-weight: 500

**Input Fields**
- Text inputs: rounded-lg, px-4 py-3, border
- Textareas: rounded-xl, p-4, border, min-h-24
- Focus states: 2px outline offset
- Labels: Body text, mb-2, font-weight: 500

**Cards**
- Standard: rounded-xl, p-6, subtle shadow
- Interactive: Add hover lift (transform translateY(-2px))
- Sections inside: gap-4 between elements

**Icons**
- Library: Material Icons via CDN
- Sizes: 20px (small UI), 24px (standard), 32px (emphasis)
- Usage: Navigation, actions, status indicators

**Dividers**
- Horizontal: my-8, subtle opacity
- Vertical: In sidebar between sections

---

## Interaction Patterns

### Navigation Flow
1. Default view: MIB Chat interface
2. Sidebar toggle: Smooth slide animation (duration-300)
3. Mode switch: Fade transition between MIB Chat and Estrelas Pontilhadas

### Chat Interactions
1. Send message: Enter key or button click
2. Message appears: Fade in animation (duration-200)
3. Auto-scroll: Smooth scroll to bottom on new message
4. Loading state: Typing indicator (three dots)

### Message-in-a-Bottle Flow
1. User writes message in textarea
2. Click "Enviar ao Mar" button
3. Confirmation feedback (brief)
4. Received messages appear in scrollable list above
5. Each message card reveals anonymously on load

---

## Accessibility Requirements

**Keyboard Navigation**
- All interactive elements tabbable
- Focus indicators visible and high contrast
- Escape key closes modals/sidebar
- Enter/Space activates buttons

**Screen Reader Support**
- ARIA labels on all icon buttons
- Role="main" for chat area
- Live region for new messages
- Alt text for BMO character imagery

**Touch Targets**
- Minimum 48x48px for all interactive elements
- Adequate spacing: gap-2 minimum between touch targets

**Text Readability**
- Line height: 1.5-1.6 for body text
- Generous letter spacing: 0.01em
- No text smaller than 12px (Caption size minimum)

---

## Responsive Breakpoints

**Mobile (< 768px)**
- Single column layout
- Sidebar becomes drawer overlay
- Chat input fixed at bottom
- Bottom navigation bar for mode switching
- Message bubbles: max-w-full (allow full width)

**Tablet (768px - 1024px)**
- Collapsible sidebar
- Chat container: max-w-3xl
- Two-column grid for resource cards

**Desktop (> 1024px)**
- Persistent sidebar
- Chat container: max-w-4xl centered
- Three-column potential for resource grid

---

## Images

**BMO Character Illustration**
- Location: Sidebar top section, Support/About area
- Description: Friendly, cartoon-style character from Adventure Time - BMO (small game console-shaped character with screen face)
- Size: 120x120px in sidebar, 200x200px in about section
- Treatment: Rounded corners, soft shadow

**Empty State Illustrations**
- Location: When no messages in Estrelas Pontilhadas
- Description: Simple line art of bottle floating in calm water
- Size: 240x240px centered
- Style: Minimal, friendly illustration

**Support Icons/Graphics**
- Location: Resource cards in support section
- Description: Simple, reassuring icons (heart, phone, book, community)
- Size: 48x48px
- Style: Line icons, friendly aesthetic

---

## Animation Guidelines

**Minimal, Purposeful Animations Only:**
- Message send: Brief fade-in (200ms)
- Sidebar toggle: Slide transition (300ms ease-out)
- Mode switch: Cross-fade (250ms)
- Button interactions: Subtle scale on press (duration-100)
- Loading states: Gentle pulse or typing indicator

**No Distracting Effects:**
- Avoid continuous animations
- No parallax or scroll-triggered effects
- Keep users focused on content and conversation

---

This design creates a safe, trustworthy environment for mental health support while maintaining modern web standards and accessibility. The Material Design foundation ensures familiarity and ease of use, critical for users seeking psychological assistance.