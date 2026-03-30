# Calendar Event Filter Design Specification

**Date**: 2026-03-30
**Project**: Punch-In Records Application Calendar Event Filter
**Feature**: Event-Based Calendar Filtering for Analytics

## Overview

Add an event filtering system to the Calendar View that allows users to focus on specific events for analytics purposes. Users can filter the calendar to show only selected events (like "Housekeeper" or "DC Class") to analyze patterns, frequency, and gaps in their punch-in data.

## Requirements Summary

- **Event Analytics Focus**: Filter calendar to show only specific events for pattern analysis
- **Collapsible Sidebar Interface**: Filter controls in a slide-out sidebar that doesn't take permanent screen space
- **Filtered Count Display**: Show only the count of filtered events on each calendar day
- **Default All Events**: Calendar starts with all events selected (preserves current behavior)
- **Multi-Event Selection**: Users can select multiple events simultaneously for comparative analysis
- **Session-Only Persistence**: Filter state resets on page reload

## User Experience Design

### Primary Use Case
A user wants to analyze their "Housekeeper" event patterns over time. They:
1. Open Calendar View (shows all events as currently)
2. Click "Filter Events" button to open sidebar
3. Uncheck all events except "Housekeeper"
4. Calendar now shows only days/counts for Housekeeper punch-ins
5. Can clearly see frequency patterns, gaps, and trends for that specific activity

### Interface Layout

**Filter Toggle Button**:
- Located in calendar header next to month navigation
- Shows "Filter Events" text with filter icon
- When filters are active, displays visual indicator (e.g., colored dot or selected count)
- Clicking toggles the sidebar open/closed

**Collapsible Sidebar**:
- Slides in from left side over the calendar
- 300px width, overlays calendar content
- Contains filter controls and closes with backdrop click or close button
- Smooth slide animation (300ms transition)

**Sidebar Contents**:
- Header: "Filter Events" title with close (×) button
- Quick Actions: "Select All" and "Clear All" buttons
- Event List: Each event displayed as:
  - Checkbox for selection state
  - Colored circle showing event color
  - Event name text
  - Events ordered alphabetically

**Calendar Display Changes**:
- Days with filtered events show count of only those events
- Days with no filtered events show no indicator (appear empty)
- All other calendar functionality remains unchanged
- Day detail panel shows all events but highlights filtered ones

## Technical Implementation

### Data Structure Changes

Add filter state management to the main application:

```javascript
// Add to PunchInApp constructor
this.calendarEventFilter = new Set(); // Selected event IDs
this.sidebarVisible = false; // Sidebar visibility state

// Initialize with all events selected (default behavior)
initializeCalendarFilter() {
    this.calendarEventFilter = new Set(this.events.map(e => e.id));
}
```

### New Components

**Filter Toggle Button**:
```html
<button id="calendarFilterToggle" class="filter-toggle-btn" onclick="app.toggleFilterSidebar()">
    <span class="filter-icon">🔍</span>
    Filter Events
    <span id="filterIndicator" class="filter-indicator"></span>
</button>
```

**Filter Sidebar**:
```html
<div id="calendarFilterSidebar" class="filter-sidebar">
    <div class="filter-header">
        <h3>Filter Events</h3>
        <button class="close-btn" onclick="app.toggleFilterSidebar()">×</button>
    </div>
    <div class="filter-actions">
        <button onclick="app.selectAllEvents()">Select All</button>
        <button onclick="app.clearAllEvents()">Clear All</button>
    </div>
    <div id="filterEventsList" class="filter-events-list">
        <!-- Event checkboxes generated dynamically -->
    </div>
</div>
```

### Core Methods

**Filter Management**:
```javascript
toggleEventFilter(eventId) {
    if (this.calendarEventFilter.has(eventId)) {
        this.calendarEventFilter.delete(eventId);
    } else {
        this.calendarEventFilter.add(eventId);
    }
    this.renderCalendar(); // Refresh display
    this.updateFilterIndicator();
}

getFilteredPunchInsForDate(date) {
    const allPunchIns = this.getPunchInsForDate(date);
    return allPunchIns.filter(punchIn =>
        this.calendarEventFilter.has(punchIn.eventId)
    );
}

selectAllEvents() {
    this.calendarEventFilter = new Set(this.events.map(e => e.id));
    this.renderFilterSidebar();
    this.renderCalendar();
}

clearAllEvents() {
    this.calendarEventFilter = new Set();
    this.renderFilterSidebar();
    this.renderCalendar();
}
```

**UI Management**:
```javascript
toggleFilterSidebar() {
    this.sidebarVisible = !this.sidebarVisible;
    const sidebar = document.getElementById('calendarFilterSidebar');

    if (this.sidebarVisible) {
        sidebar.classList.add('visible');
        this.renderFilterSidebar();
    } else {
        sidebar.classList.remove('visible');
    }
}

renderFilterSidebar() {
    const eventsList = document.getElementById('filterEventsList');
    eventsList.innerHTML = this.events.map(event => `
        <div class="filter-event-item">
            <label>
                <input type="checkbox"
                       ${this.calendarEventFilter.has(event.id) ? 'checked' : ''}
                       onchange="app.toggleEventFilter('${event.id}')">
                <span class="event-color" style="background-color: ${event.color}"></span>
                <span class="event-name">${event.name}</span>
            </label>
        </div>
    `).join('');
}
```

### Modified Components

**Calendar Day Element Creation**:
Update `createCalendarDayElement()` to use filtered punch-ins:

```javascript
// Replace existing punch-in count logic
const punchIns = this.getFilteredPunchInsForDate(date); // Use filtered method
if (punchIns.length > 0) {
    const indicator = document.createElement('div');
    indicator.className = 'punch-indicator';
    indicator.textContent = punchIns.length.toString();
    indicator.title = `${punchIns.length} filtered punch-in${punchIns.length > 1 ? 's' : ''} on this day`;
    eventsContainer.appendChild(indicator);
}
```

**Calendar Header**:
Update `renderCalendar()` to include filter button in header:

```javascript
// Add filter button to calendar header
<div class="calendar-header">
    <h2>Calendar View</h2>
    <div class="header-controls">
        <button id="calendarFilterToggle" class="filter-toggle-btn" onclick="app.toggleFilterSidebar()">
            <span class="filter-icon">🔍</span>
            Filter Events
            <span id="filterIndicator" class="filter-indicator"></span>
        </button>
        <div class="month-nav">
            <button class="month-nav-btn" id="prevMonth">‹</button>
            <span id="currentMonth"></span>
            <button class="month-nav-btn" id="nextMonth">›</button>
        </div>
    </div>
</div>
```

**Day Detail Panel Enhancement**:
Update `showDayDetail()` to highlight filtered events:

```javascript
// In day detail panel, add visual distinction for filtered events
const isFiltered = this.calendarEventFilter.has(punchIn.eventId);
const itemClass = `punch-in-item ${isFiltered ? 'filtered-event' : 'unfiltered-event'}`;
```

## CSS Styling

### Filter Sidebar Styles
```css
.filter-sidebar {
    position: fixed;
    top: 0;
    left: 0;
    width: 300px;
    height: 100vh;
    background: white;
    box-shadow: 2px 0 10px rgba(0,0,0,0.1);
    transform: translateX(-100%);
    transition: transform 0.3s ease;
    z-index: 1000;
}

.filter-sidebar.visible {
    transform: translateX(0);
}

.filter-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem;
    border-bottom: 1px solid #e0e0e0;
    background: var(--gray-50);
}

.filter-actions {
    display: flex;
    gap: 0.5rem;
    padding: 1rem;
    border-bottom: 1px solid #e0e0e0;
}

.filter-events-list {
    padding: 1rem;
    max-height: calc(100vh - 140px);
    overflow-y: auto;
}

.filter-event-item {
    margin-bottom: 0.75rem;
}

.filter-event-item label {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    cursor: pointer;
    padding: 0.5rem;
    border-radius: 4px;
    transition: background-color 0.2s;
}

.filter-event-item label:hover {
    background-color: var(--gray-50);
}

.event-color {
    width: 12px;
    height: 12px;
    border-radius: 50%;
    flex-shrink: 0;
}

.event-name {
    font-weight: 500;
}
```

### Filter Toggle Button Styles
```css
.filter-toggle-btn {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.5rem 1rem;
    background: var(--primary-color);
    color: white;
    border: none;
    border-radius: var(--border-radius);
    font-size: 0.9rem;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s;
}

.filter-toggle-btn:hover {
    background: var(--primary-hover);
}

.filter-indicator {
    background: var(--warning-color);
    color: white;
    font-size: 0.75rem;
    padding: 0.125rem 0.375rem;
    border-radius: 10px;
    font-weight: bold;
}

.filter-indicator:empty {
    display: none;
}
```

### Calendar Header Updates
```css
.calendar-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 2rem;
    padding: 1rem;
    background: white;
    border-radius: var(--border-radius);
    box-shadow: var(--shadow);
}

.header-controls {
    display: flex;
    align-items: center;
    gap: 1rem;
}
```

### Day Detail Enhancements
```css
.filtered-event {
    border-left-color: var(--accent-color);
    border-left-width: 4px;
    background: var(--accent-light);
}

.unfiltered-event {
    opacity: 0.6;
    border-left-color: var(--gray-300);
}
```

## Error Handling & Edge Cases

**Empty Filter State**:
- When no events are selected, calendar shows no punch-in indicators
- Clear visual feedback that filter is active but showing no events
- "Clear All" button becomes "Select All" to guide user back

**Dynamic Event Updates**:
- When new events are created, they're automatically added to filter (maintaining "show all" default)
- When events are deleted, they're removed from filter state
- Filter state validates against current events list on app initialization

**Mobile Responsiveness**:
- Sidebar takes full width on mobile (100vw instead of 300px)
- Filter toggle button adapts to smaller screens with icon-only mode
- Touch-friendly checkbox sizing and spacing

## Performance Considerations

**Efficient Filtering**:
- Filter operations use Set for O(1) lookup performance
- Calendar re-rendering only updates changed elements
- Sidebar rendering only happens when visible

**Memory Management**:
- Filter state uses minimal memory (Set of event IDs)
- No persistent storage prevents memory leaks
- Event listeners properly cleaned up on component updates

## Testing Strategy

**Unit Tests**:
- Filter state management (add/remove events)
- Filtered punch-in counting accuracy
- UI state synchronization

**Integration Tests**:
- Full filtering workflow (toggle sidebar, select events, view results)
- Calendar day rendering with various filter states
- Day detail panel with mixed filtered/unfiltered events

**User Acceptance Tests**:
- Analyze "Housekeeper" events over 3 months
- Compare "Office Day" vs "DC Class" frequency patterns
- Verify filter reset behavior on page reload

## Success Criteria

**Functionality**:
- Users can filter calendar to show specific events only
- Filtered view accurately displays event counts
- All existing calendar functionality remains intact
- Filter state behaves predictably and intuitively

**User Experience**:
- Filter interface is discoverable and easy to use
- Visual feedback clearly indicates active filters
- Smooth animations and responsive interactions
- Analytics insights are clearer with filtered view

**Technical Quality**:
- Implementation integrates cleanly with existing code
- Performance remains optimal with filtering enabled
- Code follows existing architecture patterns
- No breaking changes to current functionality

This design provides focused event analytics capabilities while maintaining the calendar's existing strengths and usability.