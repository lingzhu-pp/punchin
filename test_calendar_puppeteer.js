const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();

  await page.goto('http://localhost:8000/index.html');

  // Wait for the app to load
  await page.waitForSelector('.nav-btn[data-view="calendar"]');

  // Check if calendar tab exists
  const calendarTab = await page.$('.nav-btn[data-view="calendar"]');
  console.log('Calendar tab found:', !!calendarTab);

  // Click calendar tab
  await page.click('.nav-btn[data-view="calendar"]');

  // Wait a moment
  await page.waitForTimeout(1000);

  // Check if calendar view is active
  const calendarView = await page.$('#calendar.view.active');
  console.log('Calendar view active after click:', !!calendarView);

  // Check if calendar structure exists
  const calendarHeader = await page.$('#calendar .calendar-header');
  const calendarGrid = await page.$('#calendar .calendar-grid');
  console.log('Calendar header exists:', !!calendarHeader);
  console.log('Calendar grid exists:', !!calendarGrid);

  await browser.close();
})();