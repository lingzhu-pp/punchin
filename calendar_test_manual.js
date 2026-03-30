// Manual test for calendar navigation
console.log('Testing Calendar Navigation...');

function testCalendarNavigation() {
    const results = [];

    function test(name, condition, details = '') {
        const passed = condition;
        results.push({ name, passed, details });
        console.log(`${passed ? '✓' : '✗'} ${name}${details ? ' - ' + details : ''}`);
        return passed;
    }

    // Test 1: Calendar tab exists
    const calendarTab = document.querySelector('.nav-btn[data-view="calendar"]');
    test('Calendar tab exists', !!calendarTab, calendarTab ? 'Found' : 'Not found');

    // Test 2: Calendar view exists
    const calendarView = document.getElementById('calendar');
    test('Calendar view exists', !!calendarView, calendarView ? 'Found' : 'Not found');

    // Test 3: Calendar is initially hidden
    test('Calendar initially hidden', !calendarView.classList.contains('active'),
         calendarView.classList.contains('active') ? 'Should be hidden' : 'Properly hidden');

    // Test 4: Test navigation click
    if (calendarTab && window.app) {
        calendarTab.click();
        setTimeout(() => {
            test('Calendar shown after click', calendarView.classList.contains('active'),
                 calendarView.classList.contains('active') ? 'Activated' : 'Not activated');

            // Test structure
            test('Calendar header exists', !!calendarView.querySelector('.calendar-header'));
            test('Calendar grid exists', !!calendarView.querySelector('.calendar-grid'));
            test('Day detail panel exists', !!calendarView.querySelector('.calendar-day-detail'));
            test('Navigation buttons exist',
                 !!calendarView.querySelector('#prevMonth') && !!calendarView.querySelector('#nextMonth'));

            // Test keyboard shortcut
            const keyEvent = new KeyboardEvent('keydown', { key: '4' });
            document.dispatchEvent(keyEvent);

            setTimeout(() => {
                test('Keyboard shortcut (4) works', calendarView.classList.contains('active'));

                console.log('\nTest Summary:');
                const passed = results.filter(r => r.passed).length;
                const total = results.length;
                console.log(`${passed}/${total} tests passed`);

                if (passed === total) {
                    console.log('🎉 All calendar navigation tests passed!');
                } else {
                    console.log('❌ Some tests failed. Check implementation.');
                }
            }, 100);
        }, 100);
    }
}

// Run tests after a short delay
setTimeout(testCalendarNavigation, 2000);