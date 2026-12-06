import { test, expect } from '@playwright/test';

// Test data used by the contact form.
const contactData = {
  name: 'Testa Onea',
  email: 'testa.onea@example.com',
  phone: '01234567890',
  subject: 'Late check-in request',
  message: 'Please confirm if late check-in after 10 PM is possible.'
};

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

// TC-01: Verify the landing page and navigation links.
test('TC-01 - Landing page and navigation links are displayed', async ({ page }) => {
  await expect(page).toHaveTitle(/Restful-booker/i);

  // Check the main navigation links listed in the test case.
  for (const linkName of ['Rooms', 'Booking', 'Amenities', 'Location', 'Contact', 'Admin']) {
    await expect(page.getByRole('link', { name: new RegExp(linkName, 'i') }).first())
      .toBeVisible();
  }

  // Check that room cards are shown.
  await expect(page.getByText('Our Rooms', { exact: false })).toBeVisible();
});

// TC-04: Verify the page at a mobile screen size.
test('TC-04 - Mobile page does not have horizontal overflow', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.reload();

  const pageWidth = await page.evaluate(() => document.documentElement.scrollWidth);
  expect(pageWidth).toBeLessThanOrEqual(375);

  // The test checks that the main page content remains visible on mobile.
  await expect(page.locator('body')).toBeVisible();
});

// TC-05: Verify contact form fields are available and keyboard order is logical.
test('TC-05 - Contact form fields are visible', async ({ page }) => {
  const contactSection = page.getByText('Send Us a Message', { exact: false });
  await contactSection.scrollIntoViewIfNeeded();

  const name = page.getByLabel(/name/i);
  const email = page.getByLabel(/email/i);
  const phone = page.getByLabel(/phone/i);
  const subject = page.getByLabel(/subject/i);
  const message = page.getByLabel(/message/i);
  const submit = page.getByRole('button', { name: /submit/i });

  await expect(name).toBeVisible();
  await expect(email).toBeVisible();
  await expect(phone).toBeVisible();
  await expect(subject).toBeVisible();
  await expect(message).toBeVisible();
  await expect(submit).toBeVisible();

  // Start at Name and check that Tab moves to Email.
  await name.focus();
  await page.keyboard.press('Tab');
  await expect(email).toBeFocused();
});

// TC-07: Verify mandatory reservation fields show validation when left empty.
// This test assumes a Suite room can be opened and its reservation form is available.
test('TC-07 - Empty reservation form shows required field validation', async ({ page }) => {
  const suiteCard = page.locator('div').filter({ hasText: /^Suite/ }).first();
  await expect(suiteCard).toBeVisible();

  await suiteCard.getByRole('button', { name: /book now/i }).click();

  // Do not enter guest details; submit the reservation form.
  await page.getByRole('button', { name: /reserve now/i }).click();

  // Required fields should be marked invalid or show validation text.
  const requiredFields = [
    page.getByLabel(/firstname/i),
    page.getByLabel(/lastname/i),
    page.getByLabel(/email/i),
    page.getByLabel(/phone/i)
  ];

  for (const field of requiredFields) {
    await expect(field).toBeVisible();
    const invalid = await field.evaluate((element) =>
      element.matches(':invalid') ||
      element.getAttribute('aria-invalid') === 'true'
    );
    expect(invalid).toBeTruthy();
  }
});

// TC-08: Verify successful Contact form submission and confirmation.
test('TC-08 - Contact form submits with valid details', async ({ page }) => {
  await page.getByLabel(/name/i).fill(contactData.name);
  await page.getByLabel(/email/i).fill(contactData.email);
  await page.getByLabel(/phone/i).fill(contactData.phone);
  await page.getByLabel(/subject/i).fill(contactData.subject);
  await page.getByLabel(/message/i).fill(contactData.message);

  await page.getByRole('button', { name: /submit/i }).click();

  // The confirmation wording may vary by application version.
  await expect(page.getByText(/thanks|thank you|received|success/i).first())
    .toBeVisible();
});
