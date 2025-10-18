# Interactive Map with CSV Upload - Design Guidelines

## Design Approach

**Selected Approach**: Design System - Utility-Focused
**Rationale**: This is a data visualization and productivity tool where efficiency, clarity, and usability are paramount. Users need to quickly upload data, filter locations, and interact with the map without visual distractions.

**Primary Inspiration**: Google Maps, Mapbox Studio, and modern data visualization tools
**Core Principles**: 
- Clarity over decoration
- Efficient workflows
- Data-first presentation
- Responsive map interactions

---

## Core Design Elements

### A. Color Palette

**Light Mode**:
- Background: 0 0% 100% (pure white)
- Surface: 220 13% 98% (light gray surface)
- Border: 220 13% 91% (subtle borders)
- Primary: 217 91% 60% (map blue - trustworthy, data-focused)
- Primary Hover: 217 91% 50%
- Text Primary: 220 9% 15% (near black)
- Text Secondary: 220 9% 46% (muted text)
- Success: 142 71% 45% (location active)
- Warning: 38 92% 50% (validation alerts)

**Dark Mode**:
- Background: 220 13% 10% (dark base)
- Surface: 220 13% 15% (elevated surface)
- Border: 220 13% 22% (dark borders)
- Primary: 217 91% 65% (brighter for contrast)
- Primary Hover: 217 91% 70%
- Text Primary: 220 9% 95% (near white)
- Text Secondary: 220 9% 65% (muted text)
- Success: 142 71% 55%
- Warning: 38 92% 60%

### B. Typography

**Font Stack**: 
- Primary: 'Inter', system-ui, sans-serif (via Google Fonts)
- Monospace: 'JetBrains Mono', monospace (for CSV data preview)

**Type Scale**:
- H1: 2rem (32px), font-weight 700 - Main page title
- H2: 1.5rem (24px), font-weight 600 - Section headers
- H3: 1.25rem (20px), font-weight 600 - Card titles
- Body: 0.875rem (14px), font-weight 400 - Default text
- Small: 0.75rem (12px), font-weight 400 - Metadata, captions
- Button: 0.875rem (14px), font-weight 500 - CTA text

### C. Layout System

**Spacing Primitives**: Use Tailwind units of **2, 4, 6, 8, 12, 16** consistently
- Component padding: p-4 or p-6
- Section gaps: gap-4, gap-6
- Margins between major sections: mb-8 or mb-12
- Map padding from edges: p-4

**Grid Structure**:
- Two-column desktop layout: Sidebar (360px fixed) + Map (flex-1)
- Single column mobile: Collapsible drawer over map
- Max container width: Full viewport for map experience

### D. Component Library

**Upload Zone**:
- Dashed border (border-2 border-dashed)
- Drag-over state: Primary color border with light background tint
- Icon: Upload cloud from Heroicons (h-12 w-12)
- Accepts CSV files only with clear format requirements listed
- File preview table with first 5 rows after upload

**Map Container**:
- Full height minus header (h-[calc(100vh-4rem)])
- Leaflet integration with custom marker styling
- Cluster groups for dense locations (circle clusters with count)
- Custom popup cards with rounded corners and shadow

**Tag Filter System**:
- Pill-style tags with checkbox controls
- Active state: Primary background with white text
- Inactive state: Border outline with transparent background
- Tag count badges in text-secondary color

**Location Markers**:
- Custom SVG pins colored by tag category
- Hover: Scale transform (scale-110) with shadow
- Popup cards: White background, rounded-lg, shadow-xl, p-4

**Data Table** (CSV Preview):
- Striped rows (odd rows with surface background)
- Fixed header row with font-weight 600
- Monospace font for data cells
- Horizontal scroll for wide datasets

**Navigation Header**:
- Fixed top bar (h-16) with app title and controls
- Clear upload button in primary color
- Current file name display when loaded
- Filter toggle for mobile (hamburger icon)

### E. Interaction & Animation

**Minimal Animations** (60ms duration):
- Button hover: subtle scale(1.02) and brightness
- Tag selection: background color transition
- Marker hover: scale transform only
- Panel slide-in: translate-x for mobile drawer (200ms)

---

## Images

**No Hero Image**: This is a utility application - full viewport dedicated to functional map interface

**Icon Usage**:
- Use Heroicons throughout via CDN
- Upload: CloudArrowUpIcon
- Filter: FunnelIcon  
- Location: MapPinIcon
- Close: XMarkIcon
- Success: CheckCircleIcon

---

## Layout Specifications

**Desktop Layout** (lg: 1024px+):
- Left sidebar: 360px fixed width with upload + filters
- Right map area: Remaining flex space
- Sidebar: overflow-y-auto with scrollable filter list
- Map: Fixed height filling viewport

**Tablet/Mobile** (< 1024px):
- Map: Full screen
- Sidebar: Slide-out drawer from left (z-50)
- Floating filter button: Fixed bottom-right corner (rounded-full, primary color)
- Drawer backdrop: Dark overlay (bg-black/50)

**Upload Section**:
- Always visible at top of sidebar
- Compact after file loaded (just filename + re-upload button)
- Expanded state: 200px height with instructions

**Filter Section**:
- Below upload area
- Tag list with max-height and scroll
- "Clear all" button at bottom
- Shows active filter count

This design prioritizes data clarity, efficient workflows, and unobstructed map interaction while maintaining a clean, professional appearance suitable for both casual and power users.