# Design Guidelines: Modern Blogging Platform

## Design Approach

**Reference-Based Design** inspired by Medium, Hashnode, and Substack - platforms that excel at content presentation and reading experience. The design prioritizes:
- Immersive reading experience with generous whitespace
- Visual impact through cover images
- Clean, distraction-free editor interface
- Community engagement through elegant comment threads

## Color Palette

**Light Mode:**
- Background: 0 0% 100% (pure white)
- Surface: 0 0% 98% (subtle off-white for cards)
- Text Primary: 0 0% 10% (near-black for body text)
- Text Secondary: 0 0% 45% (medium gray for metadata)
- Primary Brand: 220 90% 56% (vibrant blue for CTAs and links)
- Border: 0 0% 90% (light gray dividers)

**Dark Mode:**
- Background: 0 0% 8% (deep charcoal)
- Surface: 0 0% 12% (elevated cards)
- Text Primary: 0 0% 95% (off-white for readability)
- Text Secondary: 0 0% 65% (muted gray for metadata)
- Primary Brand: 220 85% 65% (lighter blue for dark mode)
- Border: 0 0% 20% (subtle dark dividers)

**Accent Colors:**
- Upvote Active: 15 85% 60% (warm coral for engagement)
- Success: 142 76% 36% (green for published status)
- Warning: 38 92% 50% (amber for draft status)

## Typography

**Font Families:**
- Headings: 'Inter', sans-serif (weights: 700, 600)
- Body Text: 'Georgia', serif (for blog content - optimal readability)
- UI Elements: 'Inter', sans-serif (weights: 500, 400)

**Type Scale:**
- Blog Title: text-5xl md:text-6xl font-bold (60-72px)
- Section Headings: text-3xl font-semibold (30px)
- Post Title in Feed: text-2xl font-semibold (24px)
- Body Text: text-lg leading-relaxed (18px, 1.75 line-height)
- Metadata: text-sm (14px)
- UI Labels: text-base (16px)

## Layout System

**Spacing Primitives:** Use Tailwind units of 4, 6, 8, 12, 16, 20, 24 for consistent rhythm (p-4, m-8, gap-6, etc.)

**Container Widths:**
- Blog Content: max-w-3xl (optimal reading width ~750px)
- Feed Grid: max-w-7xl (full content width)
- Dashboard: max-w-6xl
- Editor Interface: max-w-4xl

**Grid Patterns:**
- Blog Feed: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8
- Single Column Reading: centered with max-w-3xl
- Dashboard: Two-column split for stats + recent posts

## Component Library

**Navigation:**
- Fixed header with backdrop-blur-md and border-b
- Logo left, user menu right
- "Write" button prominently displayed (primary color, medium weight)
- Transparent background that becomes solid on scroll

**Blog Feed Cards:**
- Large cover image (aspect-ratio: 16/9)
- Title overlay on hover with gradient background
- Author avatar, name, and date below image
- Excerpt preview (2 lines, truncated)
- Upvote count and comment count badges
- Subtle hover lift effect (translate-y-1, shadow-xl)

**Individual Blog Post:**
- Full-width hero section with cover image (h-96 md:h-[500px])
- Title and author overlaid on darkened cover with backdrop blur
- Content in centered column with generous padding (py-12 px-6)
- Pull quotes styled with border-l-4 and italic
- Inline images with rounded corners and shadow
- Code blocks with syntax highlighting background

**WYSIWYG Editor:**
- Floating toolbar with rounded corners and shadow
- Clean white workspace (dark gray in dark mode)
- Formatting buttons: Bold, Italic, Headings (H1-H3), Link, Image, Blockquote
- Cover image upload section at top with drag-and-drop zone
- Live preview toggle option
- Autosave indicator

**Comments Section:**
- Threaded design with subtle left border (border-l-2)
- Avatar + username + timestamp header
- Reply button inline with metadata
- Nested replies indented with lighter background
- "Add Comment" form with text area and submit button

**User Dashboard:**
- Stats cards showing: Total Posts, Total Upvotes, Total Comments (grid-cols-3)
- "Create New Post" prominent CTA button
- Posts list with edit/delete icons on hover
- Status badges for Published/Draft

**User Profile:**
- Cover banner area (h-48) with default gradient
- Avatar centered and overlapping banner (-mt-16)
- Bio section centered below avatar
- Grid of authored posts below (same as feed)

**Forms & Inputs:**
- Text inputs with focus ring (ring-2 ring-primary)
- Consistent padding p-3 and rounded-lg borders
- Labels with text-sm font-medium
- Error states with text-red-500 and border-red-300

**Buttons:**
- Primary: bg-primary text-white px-6 py-3 rounded-lg font-medium
- Secondary: variant="outline" with blurred background when on images
- Icon buttons for actions (upvote, delete, edit) with hover:bg-surface

## Images

**Hero Sections:**
- Landing page: Large hero with gradient overlay featuring blog posts grid preview
- Individual blog posts: Full-width cover image as banner (required for every post)

**Image Specifications:**
- Cover Images: 1200x630px recommended, displayed at aspect-ratio 16/9
- User Avatars: 128x128px, displayed as rounded-full
- Inline Editor Images: Responsive width with max-w-full
- Feed Thumbnails: Cover images at 600x400px for performance

**Image Placement:**
- Blog feed: Cover image top of each card
- Blog post view: Cover as full-width hero banner
- Editor: Cover upload section at top, inline images within content
- Profile: Cover banner + circular avatar overlap
- Comments: Small avatars (w-10 h-10) left of comment text

## Animations

**Minimal, Purposeful Motion:**
- Card hover: `transition-transform duration-200 hover:scale-[1.02]`
- Button interactions: Built-in hover states only
- Page transitions: Subtle fade-in for content (fade-in-up 300ms)
- No scroll-triggered animations or excessive motion