// Simple test for spec compliance functionality
// This tests the key requirements from the spec

console.log('Starting spec compliance verification...');

// Test 1: Calendar tab should exist and have correct structure
const calendarTab = document.getElementById('calendarTab');
console.log('Test 1 - Calendar Tab:');
if (calendarTab) {
    console.log('✓ Calendar tab found');
    console.log('✓ Has correct ID: calendarTab');

    // Check class
    const hasTabButtonClass = calendarTab.classList.contains('tab-button');
    console.log(hasTabButtonClass ? '✓ Has tab-button class' : '✗ Missing tab-button class');

    // Check onclick
    const hasOnclick = calendarTab.hasAttribute('onclick');
    const onclickValue = calendarTab.getAttribute('onclick');
    console.log(hasOnclick ? '✓ Has onclick attribute' : '✗ Missing onclick attribute');
    console.log(onclickValue === "app.showView('calendar')" ? '✓ Correct onclick value' : '✗ Incorrect onclick value: ' + onclickValue);

    // Check tab icon
    const tabIcon = calendarTab.querySelector('.tab-icon');
    console.log(tabIcon ? '✓ Has tab-icon span' : '✗ Missing tab-icon span');

    // Check data-view is removed
    const hasDataView = calendarTab.hasAttribute('data-view');
    console.log(!hasDataView ? '✓ No data-view attribute (correct)' : '✗ Still has data-view attribute');

} else {
    console.log('✗ Calendar tab not found');
}

// Test 2: Calendar view container
console.log('\nTest 2 - Calendar View Container:');
const calendarView = document.getElementById('calendarView');
console.log(calendarView ? '✓ calendarView ID found' : '✗ calendarView ID missing');

// Test 3: Day detail panel
console.log('\nTest 3 - Day Detail Panel:');
const dayDetailPanel = document.getElementById('dayDetailPanel');
console.log(dayDetailPanel ? '✓ dayDetailPanel ID found' : '✗ dayDetailPanel ID missing');

// Test 4: showView method
console.log('\nTest 4 - Method Name:');
if (typeof app !== 'undefined') {
    const hasShowView = typeof app.showView === 'function';
    console.log(hasShowView ? '✓ showView method exists' : '✗ showView method missing');

    // Test if the method works
    if (hasShowView) {
        console.log('Testing showView method...');
        try {
            app.showView('calendar');
            console.log('✓ showView method can be called');

            // Check if calendar view is active
            const calendarSection = document.getElementById('calendar');
            const isActive = calendarSection && calendarSection.classList.contains('active');
            console.log(isActive ? '✓ Calendar view becomes active' : '✗ Calendar view does not become active');

        } catch (e) {
            console.log('✗ Error calling showView:', e.message);
        }
    }
} else {
    console.log('✗ app object not available');
}

// Test 5: Keyboard shortcuts
console.log('\nTest 5 - Keyboard Shortcuts:');
console.log('Testing keyboard shortcut 4 for calendar...');
try {
    const event = new KeyboardEvent('keydown', { key: '4' });
    document.dispatchEvent(event);

    setTimeout(() => {
        const calendarSection = document.getElementById('calendar');
        const isActive = calendarSection && calendarSection.classList.contains('active');
        console.log(isActive ? '✓ Keyboard shortcut 4 works for calendar' : '✗ Keyboard shortcut 4 does not work for calendar');
    }, 100);
} catch (e) {
    console.log('✗ Error testing keyboard shortcut:', e.message);
}

console.log('\nSpec compliance verification complete.');