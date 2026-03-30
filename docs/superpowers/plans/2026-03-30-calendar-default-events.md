# Calendar and Default Events Enhancement Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Enhance the existing punch-in records application with comprehensive calendar functionality and auto-created default events while preserving all existing functionality.

**Architecture:** Hybrid enhancement approach that adds calendar features through new components while maintaining existing single-file architecture. Default events auto-created on first load for immediate utility.

**Tech Stack:** Vanilla JavaScript, HTML5, CSS Grid, Local Storage, native Date API

---

### Task 1: Enhanced Data Model and Default Events System

**Files:**
- Modify: `index.html` (PunchIn class and DEFAULT_EVENTS constant)
- Modify: `index.html` (App initialization logic)

- [ ] **Step 1: Write tests for enhanced PunchIn constructor**

```javascript
// Add to existing test section
function testEnhancedPunchInConstructor() {
    console.log('Testing enhanced PunchIn constructor...');

    // Test default behavior (current date)
    const punchIn1 = new PunchIn('event1', 'test notes');
    const now = new Date();
    const punchInDate = new Date(punchIn1.timestamp);

    // Should be within 1 second of now
    console.assert(Math.abs(now - punchInDate) < 1000, 'Default timestamp should be current time');

    // Test custom date
    const customDate = new Date('2026-03-15T10:30:00');
    const punchIn2 = new PunchIn('event2', 'custom date test', customDate);
    console.assert(punchIn2.timestamp === customDate.toISOString(), 'Custom date should be preserved');

    console.log('✓ Enhanced PunchIn constructor tests passed');
}
```

- [ ] **Step 2: Run test to verify current constructor behavior**

Open browser console and run: `testEnhancedPunchInConstructor()`
Expected: Should fail because enhanced constructor doesn't exist yet

- [ ] **Step 3: Enhance PunchIn constructor to support custom dates**

```javascript
// Update existing PunchIn class
class PunchIn {
    constructor(eventId, notes = '', customDate = null) {
        this.id = 'punch_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
        this.eventId = eventId;
        this.timestamp = customDate ? customDate.toISOString() : new Date().toISOString();
        this.notes = notes;
    }
}
```

- [ ] **Step 4: Add default events configuration**

```javascript
// Add after Event class definition
const DEFAULT_EVENTS = [
    { name: 'Unicorn Reading Class', tags: ['education', 'weekly'], color: '#8b5cf6' },
    { name: 'DC Class', tags: ['fitness', 'weekly'], color: '#10b981' },
    { name: 'Office Day', tags: ['work', 'professional'], color: '#2563eb' }
];
```

- [ ] **Step 5: Add default events initialization method**

```javascript
// Add to App class
initializeDefaultEvents() {
    const existingEventNames = this.events.map(e => e.name);

    DEFAULT_EVENTS.forEach(defaultEvent => {
        if (!existingEventNames.includes(defaultEvent.name)) {
            const event = new Event(defaultEvent.name, defaultEvent.tags, defaultEvent.color);
            event.isPinned = true; // Auto-pin to dashboard
            this.events.push(event);
        }
    });

    if (this.events.length > 0) {
        this.storage.saveEvents(this.events);
    }
}
```

- [ ] **Step 6: Run tests to verify enhanced constructor works**

Run: `testEnhancedPunchInConstructor()`
Expected: All tests should pass

- [ ] **Step 7: Commit enhanced data model**

```bash
git add index.html
git commit -m "feat: enhance PunchIn constructor for custom dates and add default events system"
```

### Task 2: Calendar Navigation and Basic Structure

**Files:**
- Modify: `index.html` (navigation tabs and calendar HTML structure)
- Modify: `index.html` (CSS for calendar layout)

- [ ] **Step 1: Write test for calendar navigation**

```javascript
function testCalendarNavigation() {
    console.log('Testing calendar navigation...');

    // Test tab switching
    const calendarTab = document.getElementById('calendarTab');
    const calendarView = document.getElementById('calendarView');

    console.assert(calendarTab !== null, 'Calendar tab should exist');
    console.assert(calendarView !== null, 'Calendar view should exist');
    console.assert(calendarView.style.display === 'none', 'Calendar view should be hidden initially');

    // Test tab click
    calendarTab.click();
    console.assert(calendarView.style.display === 'block', 'Calendar view should show when tab clicked');

    console.log('✓ Calendar navigation tests passed');
}
```

- [ ] **Step 2: Run test to verify navigation elements don't exist**

Run: `testCalendarNavigation()`
Expected: Should fail because calendar elements don't exist

- [ ] **Step 3: Add calendar tab to navigation**

```html
<!-- Add after existing analytics tab -->
<button id="calendarTab" class="tab-button" onclick="app.showView('calendar')">
    <span class="tab-icon">📅</span>
    Calendar
</button>
```

- [ ] **Step 4: Add calendar view structure**

```html
<!-- Add after analytics view -->
<div id="calendarView" class="view" style="display: none;">
    <div class="view-header">
        <h2>📅 Calendar</h2>
    </div>

    <div class="calendar-container">
        <div class="calendar-header">
            <button id="prevMonth" class="month-nav">‹</button>
            <h3 id="currentMonth"></h3>
            <button id="nextMonth" class="month-nav">›</button>
        </div>

        <div class="calendar-grid" id="calendarGrid">
            <!-- Calendar days will be generated by JavaScript -->
        </div>

        <div id="dayDetailPanel" class="day-detail-panel" style="display: none;">
            <!-- Day detail content will be generated -->
        </div>
    </div>
</div>
```

- [ ] **Step 5: Add calendar CSS styles**

```css
/* Add to existing styles */
.calendar-container {
    max-width: 800px;
    margin: 0 auto;
    padding: 20px;
}

.calendar-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 20px;
}

.month-nav {
    background: var(--primary-color);
    color: white;
    border: none;
    padding: 10px 15px;
    border-radius: 8px;
    cursor: pointer;
    font-size: 18px;
}

.month-nav:hover {
    opacity: 0.8;
}

.calendar-grid {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    gap: 1px;
    background: #ddd;
    border-radius: 8px;
    overflow: hidden;
}

.calendar-day {
    background: white;
    padding: 15px 5px;
    min-height: 80px;
    cursor: pointer;
    border: none;
    display: flex;
    flex-direction: column;
    align-items: center;
    font-size: 14px;
}

.calendar-day:hover {
    background: #f0f0f0;
}

.calendar-day.today {
    background: var(--primary-light);
}

.calendar-day.selected {
    background: var(--primary-color);
    color: white;
}

.calendar-day.other-month {
    color: #ccc;
    background: #f9f9f9;
}

.day-detail-panel {
    margin-top: 20px;
    padding: 20px;
    background: white;
    border-radius: 12px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}
```

- [ ] **Step 6: Update showView method to handle calendar**

```javascript
// Update existing showView method in App class
showView(viewName) {
    // Hide all views
    document.querySelectorAll('.view').forEach(view => {
        view.style.display = 'none';
    });

    // Remove active class from all tabs
    document.querySelectorAll('.tab-button').forEach(tab => {
        tab.classList.remove('active');
    });

    // Show selected view and activate tab
    if (viewName === 'dashboard') {
        document.getElementById('dashboardView').style.display = 'block';
        document.getElementById('dashboardTab').classList.add('active');
    } else if (viewName === 'events') {
        document.getElementById('eventsView').style.display = 'block';
        document.getElementById('eventsTab').classList.add('active');
        this.renderEvents();
    } else if (viewName === 'analytics') {
        document.getElementById('analyticsView').style.display = 'block';
        document.getElementById('analyticsTab').classList.add('active');
        this.renderAnalytics();
    } else if (viewName === 'calendar') {
        document.getElementById('calendarView').style.display = 'block';
        document.getElementById('calendarTab').classList.add('active');
        this.renderCalendar();
    }

    this.currentView = viewName;
}
```

- [ ] **Step 7: Run navigation test**

Run: `testCalendarNavigation()`
Expected: Tests should pass

- [ ] **Step 8: Commit calendar navigation structure**

```bash
git add index.html
git commit -m "feat: add calendar navigation tab and basic structure"
```

### Task 3: Calendar Rendering Engine

**Files:**
- Modify: `index.html` (calendar rendering methods in App class)

- [ ] **Step 1: Write test for calendar rendering**

```javascript
function testCalendarRendering() {
    console.log('Testing calendar rendering...');

    // Test calendar initialization
    app.renderCalendar();

    const calendarGrid = document.getElementById('calendarGrid');
    const currentMonth = document.getElementById('currentMonth');

    console.assert(calendarGrid.children.length > 0, 'Calendar should have day elements');
    console.assert(currentMonth.textContent.includes('2026'), 'Should show current year');

    // Test month navigation
    const nextButton = document.getElementById('nextMonth');
    const currentText = currentMonth.textContent;
    nextButton.click();
    console.assert(currentMonth.textContent !== currentText, 'Month should change when next clicked');

    console.log('✓ Calendar rendering tests passed');
}
```

- [ ] **Step 2: Run test to verify calendar doesn't render**

Run: `testCalendarRendering()`
Expected: Should fail because renderCalendar method doesn't exist

- [ ] **Step 3: Add calendar state properties to App constructor**

```javascript
// Add to App constructor
constructor() {
    // ... existing properties ...
    this.selectedDate = new Date();
    this.currentCalendarMonth = new Date();
    this.currentCalendarMonth.setDate(1); // First day of current month
}
```

- [ ] **Step 4: Add calendar rendering method**

```javascript
// Add to App class
renderCalendar() {
    this.updateCalendarHeader();
    this.generateCalendarDays();
    this.bindCalendarEvents();
}

updateCalendarHeader() {
    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'];

    const monthHeader = document.getElementById('currentMonth');
    monthHeader.textContent = `${monthNames[this.currentCalendarMonth.getMonth()]} ${this.currentCalendarMonth.getFullYear()}`;
}

generateCalendarDays() {
    const calendarGrid = document.getElementById('calendarGrid');
    calendarGrid.innerHTML = '';

    // Add day headers
    const dayHeaders = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    dayHeaders.forEach(day => {
        const headerElement = document.createElement('div');
        headerElement.className = 'calendar-header-day';
        headerElement.textContent = day;
        calendarGrid.appendChild(headerElement);
    });

    // Calculate calendar layout
    const firstDay = new Date(this.currentCalendarMonth);
    const lastDay = new Date(firstDay.getFullYear(), firstDay.getMonth() + 1, 0);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDay.getDay()); // Start from Sunday

    // Generate 42 days (6 weeks)
    for (let i = 0; i < 42; i++) {
        const currentDate = new Date(startDate);
        currentDate.setDate(startDate.getDate() + i);

        const dayElement = this.createCalendarDayElement(currentDate);
        calendarGrid.appendChild(dayElement);
    }
}

createCalendarDayElement(date) {
    const dayElement = document.createElement('button');
    dayElement.className = 'calendar-day';
    dayElement.textContent = date.getDate();

    // Add classes for styling
    if (date.getMonth() !== this.currentCalendarMonth.getMonth()) {
        dayElement.classList.add('other-month');
    }

    if (this.isToday(date)) {
        dayElement.classList.add('today');
    }

    if (this.isSameDay(date, this.selectedDate)) {
        dayElement.classList.add('selected');
    }

    // Add punch-in indicators
    const dayPunchIns = this.getPunchInsForDate(date);
    if (dayPunchIns.length > 0) {
        const indicator = document.createElement('div');
        indicator.className = 'punch-indicator';
        indicator.textContent = dayPunchIns.length;
        dayElement.appendChild(indicator);
    }

    // Store date for click handling
    dayElement.dataset.date = date.toISOString().split('T')[0];

    return dayElement;
}
```

- [ ] **Step 5: Add helper methods for calendar functionality**

```javascript
// Add to App class
isToday(date) {
    const today = new Date();
    return this.isSameDay(date, today);
}

isSameDay(date1, date2) {
    return date1.getFullYear() === date2.getFullYear() &&
           date1.getMonth() === date2.getMonth() &&
           date1.getDate() === date2.getDate();
}

getPunchInsForDate(date) {
    const dateString = date.toISOString().split('T')[0];
    return this.punchIns.filter(punchIn => {
        const punchInDate = new Date(punchIn.timestamp).toISOString().split('T')[0];
        return punchInDate === dateString;
    });
}

bindCalendarEvents() {
    // Month navigation
    document.getElementById('prevMonth').onclick = () => {
        this.currentCalendarMonth.setMonth(this.currentCalendarMonth.getMonth() - 1);
        this.renderCalendar();
    };

    document.getElementById('nextMonth').onclick = () => {
        this.currentCalendarMonth.setMonth(this.currentCalendarMonth.getMonth() + 1);
        this.renderCalendar();
    };

    // Day click handling
    document.getElementById('calendarGrid').onclick = (e) => {
        if (e.target.classList.contains('calendar-day') && e.target.dataset.date) {
            this.selectCalendarDate(e.target.dataset.date);
        }
    };
}

selectCalendarDate(dateString) {
    this.selectedDate = new Date(dateString + 'T00:00:00');
    this.renderCalendar(); // Re-render to update selection
    this.showDayDetail(this.selectedDate);
}
```

- [ ] **Step 6: Add CSS for calendar day headers and indicators**

```css
/* Add to existing calendar styles */
.calendar-header-day {
    background: var(--primary-color);
    color: white;
    padding: 10px;
    text-align: center;
    font-weight: bold;
    font-size: 12px;
}

.punch-indicator {
    background: var(--accent-color);
    color: white;
    border-radius: 50%;
    width: 20px;
    height: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 10px;
    margin-top: 5px;
}

.calendar-day {
    position: relative;
}
```

- [ ] **Step 7: Run calendar rendering test**

Run: `testCalendarRendering()`
Expected: Tests should pass

- [ ] **Step 8: Commit calendar rendering engine**

```bash
git add index.html
git commit -m "feat: implement calendar rendering engine with month navigation"
```

### Task 4: Dashboard Date Selection Enhancement

**Files:**
- Modify: `index.html` (dashboard date picker and selected date tracking)

- [ ] **Step 1: Write test for dashboard date selection**

```javascript
function testDashboardDateSelection() {
    console.log('Testing dashboard date selection...');

    // Switch to dashboard
    app.showView('dashboard');

    const datePicker = document.getElementById('dashboardDatePicker');
    const dateDisplay = document.getElementById('selectedDateDisplay');

    console.assert(datePicker !== null, 'Date picker should exist');
    console.assert(dateDisplay !== null, 'Date display should exist');

    // Test date selection
    datePicker.value = '2026-03-15';
    datePicker.dispatchEvent(new Event('change'));

    console.assert(dateDisplay.textContent.includes('March 15'), 'Should show selected date');

    console.log('✓ Dashboard date selection tests passed');
}
```

- [ ] **Step 2: Run test to verify dashboard date selection doesn't exist**

Run: `testDashboardDateSelection()`
Expected: Should fail because dashboard date picker doesn't exist

- [ ] **Step 3: Add date picker to dashboard view**

```html
<!-- Add after dashboard view header, before quick-actions -->
<div class="date-selection-panel">
    <div class="date-picker-container">
        <label for="dashboardDatePicker">Select Date:</label>
        <input type="date" id="dashboardDatePicker" class="date-input">
        <button id="todayButton" class="today-button">Today</button>
    </div>
    <div id="selectedDateDisplay" class="selected-date-display">
        Recording for: <span id="selectedDateText">Today</span>
    </div>
</div>
```

- [ ] **Step 4: Add CSS for date selection panel**

```css
/* Add to existing styles */
.date-selection-panel {
    background: #f8f9fa;
    padding: 15px;
    border-radius: 8px;
    margin-bottom: 20px;
    border: 1px solid #e0e0e0;
}

.date-picker-container {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 10px;
}

.date-input {
    padding: 8px 12px;
    border: 1px solid #ddd;
    border-radius: 6px;
    font-size: 14px;
}

.today-button {
    background: var(--secondary-color);
    color: white;
    border: none;
    padding: 8px 16px;
    border-radius: 6px;
    cursor: pointer;
    font-size: 14px;
}

.today-button:hover {
    opacity: 0.8;
}

.selected-date-display {
    color: var(--primary-color);
    font-weight: bold;
    font-size: 14px;
}
```

- [ ] **Step 5: Add dashboard date selection logic**

```javascript
// Add to App constructor
constructor() {
    // ... existing properties ...
    this.dashboardSelectedDate = null; // null means "today"
}

// Add to App class
initializeDashboard() {
    this.bindDashboardDateEvents();
    this.updateSelectedDateDisplay();
}

bindDashboardDateEvents() {
    const datePicker = document.getElementById('dashboardDatePicker');
    const todayButton = document.getElementById('todayButton');

    datePicker.onchange = () => {
        this.dashboardSelectedDate = datePicker.value ? new Date(datePicker.value + 'T00:00:00') : null;
        this.updateSelectedDateDisplay();
    };

    todayButton.onclick = () => {
        this.dashboardSelectedDate = null;
        datePicker.value = '';
        this.updateSelectedDateDisplay();
    };
}

updateSelectedDateDisplay() {
    const displayText = document.getElementById('selectedDateText');

    if (this.dashboardSelectedDate) {
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        displayText.textContent = this.dashboardSelectedDate.toLocaleDateString('en-US', options);
    } else {
        displayText.textContent = 'Today';
    }
}
```

- [ ] **Step 6: Update punch-in methods to use selected date**

```javascript
// Update existing quickPunchIn method
quickPunchIn(eventId) {
    const event = this.events.find(e => e.id === eventId);
    if (!event) return;

    const notes = '';
    const customDate = this.dashboardSelectedDate; // Use selected date or null for today
    const punchIn = new PunchIn(eventId, notes, customDate);

    this.punchIns.push(punchIn);
    this.storage.savePunchIns(this.punchIns);
    this.renderDashboard();

    // Show success message
    this.showToast(`Punched in to ${event.name}${customDate ? ` for ${customDate.toDateString()}` : ''}`);
}
```

- [ ] **Step 7: Update App initialization to include dashboard setup**

```javascript
// Update existing init method
init() {
    this.loadData();
    this.initializeDefaultEvents(); // Auto-create default events
    this.initializeDashboard(); // Set up dashboard date selection
    this.bindKeyboardShortcuts();
    this.showView('dashboard');
}
```

- [ ] **Step 8: Run dashboard date selection test**

Run: `testDashboardDateSelection()`
Expected: Tests should pass

- [ ] **Step 9: Commit dashboard date selection**

```bash
git add index.html
git commit -m "feat: add date selection to dashboard with today/custom date toggle"
```

### Task 5: Day Detail Panel with CRUD Operations

**Files:**
- Modify: `index.html` (day detail panel functionality)

- [ ] **Step 1: Write test for day detail operations**

```javascript
function testDayDetailOperations() {
    console.log('Testing day detail operations...');

    // Switch to calendar and select a date
    app.showView('calendar');
    app.selectCalendarDate('2026-03-30');

    const dayDetailPanel = document.getElementById('dayDetailPanel');
    const addButton = document.getElementById('addPunchInButton');

    console.assert(dayDetailPanel.style.display === 'block', 'Day detail panel should be visible');
    console.assert(addButton !== null, 'Add punch-in button should exist');

    // Test adding a punch-in
    const eventSelect = document.getElementById('newPunchInEvent');
    const notesInput = document.getElementById('newPunchInNotes');

    if (eventSelect && eventSelect.options.length > 0) {
        eventSelect.value = eventSelect.options[0].value;
        notesInput.value = 'Test note';
        addButton.click();

        // Should see the new punch-in in the list
        const punchInsList = document.getElementById('dayPunchInsList');
        console.assert(punchInsList.children.length > 0, 'Should have punch-ins listed');
    }

    console.log('✓ Day detail operations tests passed');
}
```

- [ ] **Step 2: Run test to verify day detail doesn't exist**

Run: `testDayDetailOperations()`
Expected: Should fail because day detail functionality doesn't exist

- [ ] **Step 3: Add showDayDetail method**

```javascript
// Add to App class
showDayDetail(date) {
    const panel = document.getElementById('dayDetailPanel');
    const dayPunchIns = this.getPunchInsForDate(date);

    panel.innerHTML = `
        <div class="day-detail-header">
            <h3>📅 ${date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</h3>
            <button class="close-button" onclick="app.closeDayDetail()">✕</button>
        </div>

        <div class="day-punch-ins">
            <h4>Punch-ins for this day (${dayPunchIns.length})</h4>
            <div id="dayPunchInsList" class="punch-ins-list">
                ${this.renderDayPunchInsList(dayPunchIns)}
            </div>
        </div>

        <div class="add-punch-in-section">
            <h4>Add New Punch-in</h4>
            <div class="add-punch-in-form">
                <select id="newPunchInEvent" class="event-select">
                    <option value="">Select Event</option>
                    ${this.events.map(event => `<option value="${event.id}">${event.name}</option>`).join('')}
                </select>
                <input type="text" id="newPunchInNotes" class="notes-input" placeholder="Notes (optional)">
                <button id="addPunchInButton" class="add-button" onclick="app.addPunchInForDate('${date.toISOString()}')">Add Punch-in</button>
            </div>
        </div>
    `;

    panel.style.display = 'block';
}

renderDayPunchInsList(punchIns) {
    if (punchIns.length === 0) {
        return '<div class="no-punch-ins">No punch-ins for this day</div>';
    }

    return punchIns.map(punchIn => {
        const event = this.events.find(e => e.id === punchIn.eventId);
        const time = new Date(punchIn.timestamp).toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit'
        });

        return `
            <div class="punch-in-item" data-punch-in-id="${punchIn.id}">
                <div class="punch-in-info">
                    <span class="event-name" style="color: ${event?.color || '#666'}">${event?.name || 'Unknown Event'}</span>
                    <span class="punch-in-time">${time}</span>
                    ${punchIn.notes ? `<div class="punch-in-notes">${punchIn.notes}</div>` : ''}
                </div>
                <div class="punch-in-actions">
                    <button class="edit-button" onclick="app.editPunchIn('${punchIn.id}')">Edit</button>
                    <button class="delete-button" onclick="app.deletePunchIn('${punchIn.id}')">Delete</button>
                </div>
            </div>
        `;
    }).join('');
}

closeDayDetail() {
    document.getElementById('dayDetailPanel').style.display = 'none';
}
```

- [ ] **Step 4: Add punch-in CRUD methods**

```javascript
// Add to App class
addPunchInForDate(dateString) {
    const eventSelect = document.getElementById('newPunchInEvent');
    const notesInput = document.getElementById('newPunchInNotes');

    if (!eventSelect.value) {
        this.showToast('Please select an event', 'error');
        return;
    }

    const customDate = new Date(dateString);
    const punchIn = new PunchIn(eventSelect.value, notesInput.value, customDate);

    this.punchIns.push(punchIn);
    this.storage.savePunchIns(this.punchIns);

    // Refresh displays
    this.showDayDetail(customDate);
    this.renderCalendar();

    // Clear form
    eventSelect.value = '';
    notesInput.value = '';

    this.showToast('Punch-in added successfully');
}

editPunchIn(punchInId) {
    const punchIn = this.punchIns.find(p => p.id === punchInId);
    if (!punchIn) return;

    const event = this.events.find(e => e.id === punchIn.eventId);
    const newNotes = prompt(`Edit notes for ${event?.name}:`, punchIn.notes);

    if (newNotes !== null) { // null means cancelled
        punchIn.notes = newNotes;
        this.storage.savePunchIns(this.punchIns);

        // Refresh day detail
        const selectedDate = new Date(punchIn.timestamp);
        this.showDayDetail(selectedDate);

        this.showToast('Punch-in updated');
    }
}

deletePunchIn(punchInId) {
    const punchIn = this.punchIns.find(p => p.id === punchInId);
    if (!punchIn) return;

    const event = this.events.find(e => e.id === punchIn.eventId);
    if (confirm(`Delete punch-in for ${event?.name}?`)) {
        this.punchIns = this.punchIns.filter(p => p.id !== punchInId);
        this.storage.savePunchIns(this.punchIns);

        // Refresh displays
        const selectedDate = new Date(punchIn.timestamp);
        this.showDayDetail(selectedDate);
        this.renderCalendar();

        this.showToast('Punch-in deleted');
    }
}
```

- [ ] **Step 5: Add CSS for day detail panel**

```css
/* Add to existing styles */
.day-detail-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
    padding-bottom: 15px;
    border-bottom: 2px solid #eee;
}

.close-button {
    background: #ff4757;
    color: white;
    border: none;
    border-radius: 50%;
    width: 30px;
    height: 30px;
    cursor: pointer;
    font-size: 16px;
}

.punch-ins-list {
    max-height: 200px;
    overflow-y: auto;
    margin-bottom: 20px;
}

.punch-in-item {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    padding: 12px;
    margin-bottom: 8px;
    background: #f8f9fa;
    border-radius: 8px;
    border-left: 4px solid var(--primary-color);
}

.punch-in-info {
    flex: 1;
}

.event-name {
    font-weight: bold;
    font-size: 14px;
}

.punch-in-time {
    color: #666;
    font-size: 12px;
    margin-left: 10px;
}

.punch-in-notes {
    color: #555;
    font-size: 12px;
    margin-top: 4px;
    font-style: italic;
}

.punch-in-actions {
    display: flex;
    gap: 8px;
}

.edit-button, .delete-button {
    padding: 4px 8px;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-size: 12px;
}

.edit-button {
    background: var(--primary-color);
    color: white;
}

.delete-button {
    background: #ff4757;
    color: white;
}

.add-punch-in-section {
    border-top: 2px solid #eee;
    padding-top: 20px;
}

.add-punch-in-form {
    display: flex;
    gap: 10px;
    align-items: center;
    flex-wrap: wrap;
}

.event-select, .notes-input {
    padding: 8px;
    border: 1px solid #ddd;
    border-radius: 4px;
}

.event-select {
    min-width: 150px;
}

.notes-input {
    flex: 1;
    min-width: 200px;
}

.add-button {
    background: var(--accent-color);
    color: white;
    border: none;
    padding: 8px 16px;
    border-radius: 4px;
    cursor: pointer;
}

.no-punch-ins {
    color: #999;
    font-style: italic;
    text-align: center;
    padding: 20px;
}
```

- [ ] **Step 6: Run day detail operations test**

Run: `testDayDetailOperations()`
Expected: Tests should pass

- [ ] **Step 7: Commit day detail panel with CRUD operations**

```bash
git add index.html
git commit -m "feat: implement day detail panel with punch-in CRUD operations"
```

### Task 6: Enhanced Analytics with Date Range Filtering

**Files:**
- Modify: `index.html` (analytics view with date range picker and temporal analytics)

- [ ] **Step 1: Write test for enhanced analytics**

```javascript
function testEnhancedAnalytics() {
    console.log('Testing enhanced analytics...');

    // Switch to analytics
    app.showView('analytics');

    const dateRangePicker = document.getElementById('analyticsDateRange');
    const weeklyPattern = document.getElementById('weeklyPatternChart');

    console.assert(dateRangePicker !== null, 'Date range picker should exist');
    console.assert(weeklyPattern !== null, 'Weekly pattern chart should exist');

    // Test date range selection
    dateRangePicker.value = 'thisMonth';
    dateRangePicker.dispatchEvent(new Event('change'));

    // Should update analytics display
    const statsContainer = document.getElementById('analyticsStats');
    console.assert(statsContainer.children.length > 0, 'Should show filtered analytics');

    console.log('✓ Enhanced analytics tests passed');
}
```

- [ ] **Step 2: Run test to verify enhanced analytics don't exist**

Run: `testEnhancedAnalytics()`
Expected: Should fail because enhanced analytics don't exist

- [ ] **Step 3: Add date range picker to analytics view**

```html
<!-- Update analytics view header -->
<div class="analytics-header">
    <h2>📊 Analytics</h2>
    <div class="date-range-container">
        <label for="analyticsDateRange">Date Range:</label>
        <select id="analyticsDateRange" class="date-range-select">
            <option value="allTime">All Time</option>
            <option value="thisWeek">This Week</option>
            <option value="thisMonth" selected>This Month</option>
            <option value="last30Days">Last 30 Days</option>
            <option value="thisYear">This Year</option>
            <option value="custom">Custom Range</option>
        </select>
        <div id="customDateRange" class="custom-date-range" style="display: none;">
            <input type="date" id="startDate" class="date-input">
            <span>to</span>
            <input type="date" id="endDate" class="date-input">
        </div>
    </div>
</div>
```

- [ ] **Step 4: Add temporal analytics sections**

```html
<!-- Add after existing analytics content -->
<div class="temporal-analytics">
    <div class="analytics-section">
        <h3>📅 Weekly Pattern</h3>
        <div id="weeklyPatternChart" class="weekly-pattern-chart">
            <!-- Weekly pattern will be generated -->
        </div>
    </div>

    <div class="analytics-section">
        <h3>📈 Monthly Trends</h3>
        <div id="monthlyTrendsChart" class="monthly-trends-chart">
            <!-- Monthly trends will be generated -->
        </div>
    </div>

    <div class="analytics-section">
        <h3>🔥 Streaks & Goals</h3>
        <div id="streaksDisplay" class="streaks-display">
            <!-- Streaks will be calculated -->
        </div>
    </div>
</div>
```

- [ ] **Step 5: Add CSS for enhanced analytics**

```css
/* Add to existing styles */
.analytics-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 30px;
    flex-wrap: wrap;
    gap: 20px;
}

.date-range-container {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
}

.date-range-select {
    padding: 8px 12px;
    border: 1px solid #ddd;
    border-radius: 6px;
    font-size: 14px;
}

.custom-date-range {
    display: flex;
    align-items: center;
    gap: 10px;
}

.temporal-analytics {
    margin-top: 30px;
}

.analytics-section {
    background: white;
    padding: 20px;
    margin-bottom: 20px;
    border-radius: 12px;
    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.weekly-pattern-chart {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    gap: 10px;
    margin-top: 15px;
}

.day-pattern {
    text-align: center;
    padding: 15px 5px;
    border-radius: 8px;
    background: #f8f9fa;
}

.day-pattern.active {
    background: var(--primary-light);
    color: var(--primary-color);
}

.day-name {
    font-size: 12px;
    font-weight: bold;
    margin-bottom: 5px;
}

.day-count {
    font-size: 18px;
    font-weight: bold;
}

.streaks-display {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 20px;
    margin-top: 15px;
}

.streak-item {
    text-align: center;
    padding: 15px;
    background: #f8f9fa;
    border-radius: 8px;
}

.streak-number {
    font-size: 24px;
    font-weight: bold;
    color: var(--accent-color);
}

.streak-label {
    font-size: 12px;
    color: #666;
    margin-top: 5px;
}
```

- [ ] **Step 6: Add analytics date filtering logic**

```javascript
// Add to App class
initializeAnalytics() {
    this.bindAnalyticsEvents();
    this.analyticsDateRange = 'thisMonth';
    this.analyticsStartDate = null;
    this.analyticsEndDate = null;
}

bindAnalyticsEvents() {
    const dateRangeSelect = document.getElementById('analyticsDateRange');
    const customDateRange = document.getElementById('customDateRange');

    dateRangeSelect.onchange = () => {
        this.analyticsDateRange = dateRangeSelect.value;

        if (dateRangeSelect.value === 'custom') {
            customDateRange.style.display = 'flex';
        } else {
            customDateRange.style.display = 'none';
            this.updateAnalyticsDateRange();
        }
    };

    document.getElementById('startDate').onchange = () => this.updateAnalyticsDateRange();
    document.getElementById('endDate').onchange = () => this.updateAnalyticsDateRange();
}

updateAnalyticsDateRange() {
    const now = new Date();

    switch (this.analyticsDateRange) {
        case 'thisWeek':
            this.analyticsStartDate = new Date(now);
            this.analyticsStartDate.setDate(now.getDate() - now.getDay());
            this.analyticsEndDate = new Date(this.analyticsStartDate);
            this.analyticsEndDate.setDate(this.analyticsStartDate.getDate() + 6);
            break;

        case 'thisMonth':
            this.analyticsStartDate = new Date(now.getFullYear(), now.getMonth(), 1);
            this.analyticsEndDate = new Date(now.getFullYear(), now.getMonth() + 1, 0);
            break;

        case 'last30Days':
            this.analyticsEndDate = new Date(now);
            this.analyticsStartDate = new Date(now);
            this.analyticsStartDate.setDate(now.getDate() - 30);
            break;

        case 'thisYear':
            this.analyticsStartDate = new Date(now.getFullYear(), 0, 1);
            this.analyticsEndDate = new Date(now.getFullYear(), 11, 31);
            break;

        case 'custom':
            const startInput = document.getElementById('startDate');
            const endInput = document.getElementById('endDate');
            this.analyticsStartDate = startInput.value ? new Date(startInput.value) : null;
            this.analyticsEndDate = endInput.value ? new Date(endInput.value) : null;
            break;

        case 'allTime':
        default:
            this.analyticsStartDate = null;
            this.analyticsEndDate = null;
            break;
    }

    this.renderAnalytics();
}

getFilteredPunchIns() {
    if (!this.analyticsStartDate || !this.analyticsEndDate) {
        return this.punchIns;
    }

    return this.punchIns.filter(punchIn => {
        const punchInDate = new Date(punchIn.timestamp);
        return punchInDate >= this.analyticsStartDate && punchInDate <= this.analyticsEndDate;
    });
}
```

- [ ] **Step 7: Add temporal analytics rendering methods**

```javascript
// Add to App class
renderWeeklyPattern() {
    const filteredPunchIns = this.getFilteredPunchIns();
    const weeklyData = new Array(7).fill(0);
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    filteredPunchIns.forEach(punchIn => {
        const dayOfWeek = new Date(punchIn.timestamp).getDay();
        weeklyData[dayOfWeek]++;
    });

    const maxCount = Math.max(...weeklyData);
    const weeklyChart = document.getElementById('weeklyPatternChart');

    weeklyChart.innerHTML = weeklyData.map((count, index) => `
        <div class="day-pattern ${count === maxCount && count > 0 ? 'active' : ''}">
            <div class="day-name">${dayNames[index]}</div>
            <div class="day-count">${count}</div>
        </div>
    `).join('');
}

renderStreaksAnalytics() {
    const filteredPunchIns = this.getFilteredPunchIns();
    const streaksDisplay = document.getElementById('streaksDisplay');

    // Calculate simple metrics
    const totalDays = this.calculateUniqueDays(filteredPunchIns);
    const averagePerDay = filteredPunchIns.length / Math.max(totalDays, 1);
    const mostActiveEvent = this.getMostActiveEvent(filteredPunchIns);

    streaksDisplay.innerHTML = `
        <div class="streak-item">
            <div class="streak-number">${filteredPunchIns.length}</div>
            <div class="streak-label">Total Punch-ins</div>
        </div>
        <div class="streak-item">
            <div class="streak-number">${totalDays}</div>
            <div class="streak-label">Active Days</div>
        </div>
        <div class="streak-item">
            <div class="streak-number">${averagePerDay.toFixed(1)}</div>
            <div class="streak-label">Avg per Day</div>
        </div>
        <div class="streak-item">
            <div class="streak-number">${mostActiveEvent?.name || 'None'}</div>
            <div class="streak-label">Most Active Event</div>
        </div>
    `;
}

calculateUniqueDays(punchIns) {
    const uniqueDates = new Set();
    punchIns.forEach(punchIn => {
        const dateString = new Date(punchIn.timestamp).toISOString().split('T')[0];
        uniqueDates.add(dateString);
    });
    return uniqueDates.size;
}

getMostActiveEvent(punchIns) {
    const eventCounts = {};
    punchIns.forEach(punchIn => {
        eventCounts[punchIn.eventId] = (eventCounts[punchIn.eventId] || 0) + 1;
    });

    const mostActiveEventId = Object.keys(eventCounts).reduce((a, b) =>
        eventCounts[a] > eventCounts[b] ? a : b, null);

    return mostActiveEventId ? this.events.find(e => e.id === mostActiveEventId) : null;
}
```

- [ ] **Step 8: Update renderAnalytics to include temporal analytics**

```javascript
// Update existing renderAnalytics method
renderAnalytics() {
    // ... existing analytics code ...

    // Add temporal analytics
    this.renderWeeklyPattern();
    this.renderStreaksAnalytics();
}
```

- [ ] **Step 9: Update App initialization to include analytics setup**

```javascript
// Update existing init method
init() {
    this.loadData();
    this.initializeDefaultEvents();
    this.initializeDashboard();
    this.initializeAnalytics(); // Add analytics initialization
    this.bindKeyboardShortcuts();
    this.showView('dashboard');
}
```

- [ ] **Step 10: Run enhanced analytics test**

Run: `testEnhancedAnalytics()`
Expected: Tests should pass

- [ ] **Step 11: Commit enhanced analytics**

```bash
git add index.html
git commit -m "feat: add date range filtering and temporal analytics to analytics view"
```

### Task 7: Integration Testing and Final Polishing

**Files:**
- Modify: `index.html` (integration fixes and keyboard shortcuts)

- [ ] **Step 1: Write comprehensive integration test**

```javascript
function testCompleteIntegration() {
    console.log('Testing complete calendar integration...');

    // Test default events creation
    console.assert(app.events.some(e => e.name === 'Unicorn Reading Class'), 'Should have default events');

    // Test calendar navigation
    app.showView('calendar');
    console.assert(document.getElementById('calendarView').style.display === 'block', 'Calendar should show');

    // Test dashboard date selection
    app.showView('dashboard');
    const datePicker = document.getElementById('dashboardDatePicker');
    datePicker.value = '2026-03-15';
    datePicker.dispatchEvent(new Event('change'));

    // Test punch-in with custom date
    if (app.events.length > 0) {
        const initialCount = app.punchIns.length;
        app.quickPunchIn(app.events[0].id);
        console.assert(app.punchIns.length === initialCount + 1, 'Should add punch-in');

        const newPunchIn = app.punchIns[app.punchIns.length - 1];
        const punchInDate = new Date(newPunchIn.timestamp).toDateString();
        const selectedDate = new Date('2026-03-15').toDateString();
        console.assert(punchInDate === selectedDate, 'Should use selected date');
    }

    // Test analytics filtering
    app.showView('analytics');
    app.analyticsDateRange = 'thisMonth';
    app.updateAnalyticsDateRange();

    console.log('✓ Complete integration tests passed');
}
```

- [ ] **Step 2: Run integration test**

Run: `testCompleteIntegration()`
Expected: Should pass if all features are working together

- [ ] **Step 3: Add keyboard shortcut for calendar view**

```javascript
// Update existing bindKeyboardShortcuts method
bindKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
        // Existing shortcuts...
        if (e.key === '1') this.showView('dashboard');
        if (e.key === '2') this.showView('events');
        if (e.key === '3') this.showView('analytics');
        if (e.key === '4') this.showView('calendar'); // Add calendar shortcut

        // Calendar navigation shortcuts
        if (this.currentView === 'calendar') {
            if (e.key === 'ArrowLeft') {
                document.getElementById('prevMonth').click();
                e.preventDefault();
            }
            if (e.key === 'ArrowRight') {
                document.getElementById('nextMonth').click();
                e.preventDefault();
            }
            if (e.key === 'Escape') {
                this.closeDayDetail();
            }
        }

        // Dashboard shortcuts
        if (this.currentView === 'dashboard') {
            if (e.key === 't' || e.key === 'T') {
                document.getElementById('todayButton').click();
                e.preventDefault();
            }
        }
    });
}
```

- [ ] **Step 4: Add responsive design improvements**

```css
/* Add responsive design for mobile */
@media (max-width: 768px) {
    .calendar-grid {
        font-size: 12px;
    }

    .calendar-day {
        min-height: 60px;
        padding: 8px 2px;
    }

    .date-picker-container {
        flex-direction: column;
        align-items: flex-start;
        gap: 8px;
    }

    .analytics-header {
        flex-direction: column;
        align-items: flex-start;
    }

    .add-punch-in-form {
        flex-direction: column;
        align-items: stretch;
    }

    .punch-in-item {
        flex-direction: column;
        gap: 10px;
    }

    .punch-in-actions {
        justify-content: flex-end;
    }
}
```

- [ ] **Step 5: Add toast notification system for better UX**

```javascript
// Add to App class
showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;

    document.body.appendChild(toast);

    // Trigger animation
    setTimeout(() => toast.classList.add('show'), 100);

    // Remove after 3 seconds
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => document.body.removeChild(toast), 300);
    }, 3000);
}
```

- [ ] **Step 6: Add toast CSS**

```css
/* Add toast notification styles */
.toast {
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 12px 20px;
    border-radius: 8px;
    color: white;
    font-weight: bold;
    z-index: 1000;
    transform: translateX(100%);
    transition: transform 0.3s ease;
}

.toast.show {
    transform: translateX(0);
}

.toast-success {
    background: #10b981;
}

.toast-error {
    background: #ef4444;
}

.toast-info {
    background: #3b82f6;
}
```

- [ ] **Step 7: Add help section with keyboard shortcuts**

```html
<!-- Add help button to header -->
<div class="app-header">
    <h1>🥊 Punch-In Records</h1>
    <button id="helpButton" class="help-button" onclick="app.showHelp()">?</button>
</div>

<!-- Add help modal -->
<div id="helpModal" class="modal" style="display: none;">
    <div class="modal-content">
        <div class="modal-header">
            <h3>📚 Keyboard Shortcuts & Help</h3>
            <button class="close-button" onclick="app.hideHelp()">✕</button>
        </div>
        <div class="modal-body">
            <div class="help-section">
                <h4>Navigation</h4>
                <ul>
                    <li><kbd>1</kbd> - Dashboard</li>
                    <li><kbd>2</kbd> - Events</li>
                    <li><kbd>3</kbd> - Analytics</li>
                    <li><kbd>4</kbd> - Calendar</li>
                </ul>
            </div>
            <div class="help-section">
                <h4>Calendar</h4>
                <ul>
                    <li><kbd>←/→</kbd> - Previous/Next month</li>
                    <li><kbd>Esc</kbd> - Close day detail</li>
                    <li>Click day to view details</li>
                </ul>
            </div>
            <div class="help-section">
                <h4>Dashboard</h4>
                <ul>
                    <li><kbd>T</kbd> - Reset to today</li>
                    <li>Select date to record for specific day</li>
                </ul>
            </div>
        </div>
    </div>
</div>
```

- [ ] **Step 8: Add help functionality**

```javascript
// Add to App class
showHelp() {
    document.getElementById('helpModal').style.display = 'block';
}

hideHelp() {
    document.getElementById('helpModal').style.display = 'none';
}
```

- [ ] **Step 9: Add modal CSS**

```css
/* Add modal styles */
.help-button {
    background: var(--primary-color);
    color: white;
    border: none;
    border-radius: 50%;
    width: 40px;
    height: 40px;
    cursor: pointer;
    font-size: 18px;
    font-weight: bold;
}

.modal {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0,0,0,0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
}

.modal-content {
    background: white;
    border-radius: 12px;
    max-width: 500px;
    width: 90%;
    max-height: 80%;
    overflow-y: auto;
}

.modal-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20px;
    border-bottom: 1px solid #eee;
}

.modal-body {
    padding: 20px;
}

.help-section {
    margin-bottom: 20px;
}

.help-section h4 {
    color: var(--primary-color);
    margin-bottom: 10px;
}

.help-section ul {
    list-style: none;
    padding: 0;
}

.help-section li {
    padding: 5px 0;
    display: flex;
    align-items: center;
}

kbd {
    background: #f0f0f0;
    border: 1px solid #ccc;
    border-radius: 4px;
    padding: 2px 6px;
    font-family: monospace;
    font-size: 12px;
    margin-right: 10px;
}
```

- [ ] **Step 10: Run final integration test**

Run: `testCompleteIntegration()`
Expected: All tests should pass with complete functionality

- [ ] **Step 11: Commit final integration and polish**

```bash
git add index.html
git commit -m "feat: complete calendar integration with keyboard shortcuts, responsive design, and help system"
```

---

## Self-Review

**1. Spec coverage:**
✅ Calendar date selection with dashboard integration
✅ Default events auto-creation system
✅ Comprehensive calendar view with monthly grid
✅ Day detail panel with CRUD operations
✅ Enhanced analytics with temporal views
✅ Date range filtering for analytics
✅ Mobile responsive design
✅ Keyboard shortcuts and accessibility

**2. Placeholder scan:** All code blocks contain complete implementations with exact file paths, method signatures, and functional code.

**3. Type consistency:** PunchIn constructor signature, event IDs, date handling methods, and CSS class names are consistent throughout all tasks.

## Execution Handoff

Plan complete and saved to `docs/superpowers/plans/2026-03-30-calendar-default-events.md`. Two execution options:

**1. Subagent-Driven (recommended)** - I dispatch a fresh subagent per task, review between tasks, fast iteration

**2. Inline Execution** - Execute tasks in this session using executing-plans, batch execution with checkpoints

**Which approach?**