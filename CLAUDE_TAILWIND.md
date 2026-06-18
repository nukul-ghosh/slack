# Tailwind CSS Dark Theme Guidelines for Slack Clone

## Project-Specific Design System

This document defines the dark theme design system for the Slack clone project only. These guidelines override the default theme and should be applied consistently across all UI components.

## Dark Theme Color Palette

### Background Colors
- **Primary Background**: `bg-slate-900` (#0f172a) - Main app background
- **Secondary Background**: `bg-slate-800` (#1e293b) - Cards, panels, elevated surfaces
- **Tertiary Background**: `bg-slate-700` (#334155) - Hover states, active elements
- **Sidebar Background**: `bg-slate-950` (#020617) - Sidebar and navigation
- **Message Background**: `bg-slate-800/50` - Message containers with transparency

### Text Colors
- **Primary Text**: `text-slate-100` (#f1f5f9) - Main body text
- **Secondary Text**: `text-slate-400` (#94a3b8) - Supporting text, timestamps
- **Muted Text**: `text-slate-500` (#64748b) - Placeholders, disabled text
- **White Text**: `text-white` - Headers, emphasized text

### Accent Colors
- **Primary Brand**: `bg-indigo-600` (#4f46e5) / `hover:bg-indigo-700` - Primary actions, links
- **Success/Online**: `bg-emerald-500` (#10b981) - Online indicators, success states
- **Warning**: `bg-amber-500` (#f59e0b) - Warnings, away status
- **Danger**: `bg-red-500` (#ef4444) - Errors, delete actions
- **Info**: `bg-blue-500` (#3b82f6) - Information, mentions

### Border Colors
- **Subtle Border**: `border-slate-700` (#334155) - Default borders
- **Strong Border**: `border-slate-600` (#475569) - Emphasized borders
- **Focus Border**: `border-indigo-500` - Focus states

## Component Patterns

### Buttons

**Primary Button:**
```tsx
className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-slate-900"
```

**Secondary Button:**
```tsx
className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-slate-100 font-medium rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2 focus:ring-offset-slate-900"
```

**Danger Button:**
```tsx
className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-medium rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 focus:ring-offset-slate-900"
```

**Ghost Button:**
```tsx
className="px-4 py-2 text-slate-300 hover:text-white hover:bg-slate-700 font-medium rounded-md transition-colors"
```

### Input Fields

**Text Input:**
```tsx
className="w-full px-3 py-2 bg-slate-800 border border-slate-600 rounded-md text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
```

**Textarea:**
```tsx
className="w-full px-3 py-2 bg-slate-800 border border-slate-600 rounded-md text-slate-100 placeholder-slate-500 resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
```

### Cards & Containers

**Card:**
```tsx
className="bg-slate-800 rounded-lg border border-slate-700 shadow-lg"
```

**Message Container:**
```tsx
className="p-3 hover:bg-slate-800/50 transition-colors rounded-md"
```

**Panel:**
```tsx
className="bg-slate-900 border-r border-slate-700"
```

### Navigation

**Sidebar Item (Inactive):**
```tsx
className="flex items-center px-4 py-2 text-slate-300 hover:bg-slate-800 hover:text-white rounded-md transition-colors cursor-pointer"
```

**Sidebar Item (Active):**
```tsx
className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-md font-medium"
```

**Channel Item:**
```tsx
className="flex items-center px-3 py-1.5 text-slate-400 hover:bg-slate-800 hover:text-slate-100 rounded transition-colors cursor-pointer group"
```

### Typography

**Page Title:**
```tsx
className="text-2xl font-bold text-white"
```

**Section Header:**
```tsx
className="text-lg font-semibold text-slate-100"
```

**Body Text:**
```tsx
className="text-sm text-slate-100"
```

**Supporting Text:**
```tsx
className="text-sm text-slate-400"
```

**Timestamp:**
```tsx
className="text-xs text-slate-500"
```

### Status Indicators

**Online Status:**
```tsx
className="w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-slate-900"
```

**Away Status:**
```tsx
className="w-2.5 h-2.5 bg-amber-500 rounded-full border-2 border-slate-900"
```

**Offline Status:**
```tsx
className="w-2.5 h-2.5 bg-slate-600 rounded-full border-2 border-slate-900"
```

### Badges & Tags

**Notification Badge:**
```tsx
className="px-2 py-0.5 bg-red-500 text-white text-xs font-semibold rounded-full"
```

**Count Badge:**
```tsx
className="px-2 py-0.5 bg-slate-700 text-slate-300 text-xs font-medium rounded-full"
```

### Scrollbars

**Custom Scrollbar:**
```css
.custom-scrollbar::-webkit-scrollbar {
  width: 8px;
}

.custom-scrollbar::-webkit-scrollbar-track {
  background: #1e293b; /* slate-800 */
}

.custom-scrollbar::-webkit-scrollbar-thumb {
  background: #475569; /* slate-600 */
  border-radius: 4px;
}

.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background: #64748b; /* slate-500 */
}
```

## Layout Structure

### Application Shell
```tsx
<div className="h-screen bg-slate-900 text-slate-100">
  {/* Sidebar */}
  <aside className="w-64 bg-slate-950 border-r border-slate-800">
    {/* Sidebar content */}
  </aside>

  {/* Main Content */}
  <main className="flex-1 bg-slate-900">
    {/* Content */}
  </main>
</div>
```

## Accessibility Requirements

1. **Focus States**: All interactive elements MUST have visible focus rings using `focus:ring-2` and appropriate color
2. **Color Contrast**: Ensure minimum 4.5:1 contrast ratio for normal text, 3:1 for large text
3. **Hover States**: All clickable elements MUST have hover state feedback
4. **Transition Effects**: Use `transition-colors` for smooth state changes

## Animation Guidelines

- Use `transition-colors` for color changes (duration: 150ms default)
- Use `transition-all` sparingly, prefer specific properties
- Use `duration-200` for quick interactions
- Use `duration-300` for panel/modal animations

## Spacing System

- **Tight spacing**: `space-y-1` or `gap-1` (0.25rem)
- **Compact spacing**: `space-y-2` or `gap-2` (0.5rem)
- **Default spacing**: `space-y-3` or `gap-3` (0.75rem)
- **Comfortable spacing**: `space-y-4` or `gap-4` (1rem)
- **Loose spacing**: `space-y-6` or `gap-6` (1.5rem)

## Implementation Priority

When updating the UI, follow this order:

1. **Layout Components** (Sidebar, WorkspaceContainer, Layout)
2. **Channel Components** (ChannelList, ChannelHeader)
3. **Message Components** (MessageItem, MessageList, MessageComposer)
4. **Auth Components** (Login)
5. **Common Components** (Modal, Button, Input)

## Implementation Status

✅ **Completed Components:**

1. **Layout Components**
   - `MainLayout.tsx` - Updated to slate-900 background
   - `Sidebar.tsx` - Dark theme with slate-950 background, indigo accents
   - `Workspace.tsx` - Dark welcome screen with slate colors

2. **Channel Components**
   - `ChannelList.tsx` - Indigo active state, slate hover states
   - `ChannelHeader.tsx` - Slate-800 header with proper contrast
   - `ChannelView.tsx` - (No changes needed, container only)
   - `CreateChannelModal.tsx` - Dark modal with slate-800 background

3. **Message Components**
   - `MessageList.tsx` - Dark background with custom scrollbar
   - `MessageItem.tsx` - Slate hover states, dark action buttons, improved reactions
   - `MessageComposer.tsx` - Dark input with indigo focus ring

4. **Auth Components**
   - `Login.tsx` - Dark gradient background, slate-800 form card

5. **Global Styles**
   - `index.css` - Updated body background and scrollbar styles for dark theme

## Testing Checklist

- [x] All backgrounds use dark theme colors
- [x] Text has sufficient contrast
- [x] Hover states are visible
- [x] Focus states are clearly indicated
- [x] Buttons have consistent styling
- [x] Input fields are clearly defined
- [x] Borders are subtle but visible
- [x] Status indicators are clear (emerald-500 for online)
- [x] Scrollbars match the theme (slate colors)

## Key Color Mappings

**Old Theme → New Dark Theme:**
- `bg-white` → `bg-slate-900` or `bg-slate-800`
- `text-slack-text` → `text-slate-100` or `text-white`
- `text-slack-textLight` → `text-slate-400`
- `text-slack-textMuted` → `text-slate-500`
- `border-slack-border` → `border-slate-700`
- `bg-slack-hover` → `bg-slate-800` or `bg-slate-700`
- `bg-slack-purple` → `bg-indigo-600`
- `bg-slack-green` → `bg-emerald-500`
- Purple sidebar → `bg-slate-950`
