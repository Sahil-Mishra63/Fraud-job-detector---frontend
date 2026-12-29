
import { test, expect } from '@playwright/test';

const BASE_URL = 'https://safe-job-beryl.vercel.app';

const USER_EMAIL = process.env.SAFEJOB_USER_EMAIL!;
const USER_PASSWORD = process.env.SAFEJOB_USER_PASSWORD!;

async function loginAsUser(page: any) {
  if (!USER_EMAIL || !USER_PASSWORD) {
    throw new Error('Set SAFEJOB_USER_EMAIL and SAFEJOB_USER_PASSWORD first.');
  }

  await page.goto(`${BASE_URL}/login`);

  await page.getByPlaceholder('you@example.com').fill(USER_EMAIL);
  await page.getByPlaceholder('Enter your password').fill(USER_PASSWORD);

  await page.getByRole('button', { name: 'Sign In' }).click();

  await expect(page).toHaveURL(/dashboard/, { timeout: 20000 });
}

test.describe('SAFE JOB - Frontend Functional Testing', () => {

  test('FE-01: Login page loads', async ({ page }) => {
    await page.goto(`${BASE_URL}/login`);

    await expect(
      page.getByRole('heading', { name: 'Welcome back' })
    ).toBeVisible();

    await page.screenshot({
      path: 'test-results/login-page.png',
      fullPage: true
    });
  });

  test('FE-02: Registration page loads', async ({ page }) => {
    await page.goto(`${BASE_URL}/register`);

    await expect(
      page.getByRole('heading', { name: 'Join SAFE JOB' })
    ).toBeVisible();

    await expect(
      page.getByPlaceholder('Enter your full name')
    ).toBeVisible();

    await page.screenshot({
      path: 'test-results/register-page.png',
      fullPage: true
    });
  });

  test('FE-03: Registration form required fields', async ({ page }) => {
    await page.goto(`${BASE_URL}/register`);

    await page.getByRole('button', {
      name: 'Create Account'
    }).click();

    await expect(
      page.getByPlaceholder('Enter your full name')
    ).toBeVisible();

    // Browser validation should prevent submission.
    await expect(page).toHaveURL(/register/);
  });

  test('FE-04: Login with invalid credentials', async ({ page }) => {
    await page.goto(`${BASE_URL}/login`);

    await page.getByPlaceholder('you@example.com')
      .fill('invalid-test@example.com');

    await page.getByPlaceholder('Enter your password')
      .fill('WrongPassword123');

    await page.getByRole('button', { name: 'Sign In' }).click();

    await expect(page.locator('form')).toBeVisible();

    await expect(
      page.getByText(/invalid email or password/i)
    ).toBeVisible({ timeout: 15000 });
  });

  test('FE-05: Successful user login', async ({ page }) => {
    await loginAsUser(page);

    await expect(page).toHaveURL(/dashboard/);

    await page.screenshot({
      path: 'test-results/user-dashboard.png',
      fullPage: true
    });
  });

  test('FE-06: Job analysis form loads', async ({ page }) => {
    await loginAsUser(page);

    await page.goto(`${BASE_URL}/analyze`);

    await expect(
      page.getByRole('heading', { name: 'Analyze a Job Posting' })
    ).toBeVisible();

    await expect(
      page.getByPlaceholder('e.g. Software Engineer')
    ).toBeVisible();

    await page.screenshot({
      path: 'test-results/analyze-job-page.png',
      fullPage: true
    });
  });

  test('FE-07: Job analysis required field validation', async ({ page }) => {
    await loginAsUser(page);

    await page.goto(`${BASE_URL}/analyze`);

    await page.getByRole('button', {
      name: 'Analyze Job Posting'
    }).click();

    await expect(
      page.getByText('Job title is required.')
    ).toBeVisible();

    await expect(
      page.getByText('Job description is required.')
    ).toBeVisible();
  });

  test('FE-08: Successful job analysis', async ({ page }) => {
    test.setTimeout(60000);

    await loginAsUser(page);

    await page.goto(`${BASE_URL}/analyze`);

    await page.getByPlaceholder('e.g. Software Engineer')
      .fill('Software Developer');

    await page.getByPlaceholder('e.g. Hyderabad, India')
      .fill('Bengaluru, India');

    await page.getByPlaceholder('Describe the company, if available...')
      .fill('A software development company hiring developers.');

    await page.getByPlaceholder('Paste the complete job description...')
      .fill('We are hiring a software developer with knowledge of Angular, JavaScript, Node.js and MongoDB.');

    await page.getByPlaceholder('Paste required skills, qualifications and experience...')
      .fill('Angular, JavaScript, Node.js and MongoDB.');

    await page.getByLabel('No', { exact: true }).check();

    await page.getByRole('button', {
      name: 'Analyze Job Posting'
    }).click();

    await expect(page).toHaveURL(/analysis-result\/.+/, {
      timeout: 45000
    });

    await page.screenshot({
      path: 'test-results/analysis-result.png',
      fullPage: true
    });
  });

  test('FE-09: Analysis history page loads', async ({ page }) => {
    await loginAsUser(page);

    await page.goto(`${BASE_URL}/history`);

    await expect(page.locator('body')).toBeVisible();

    await page.screenshot({
      path: 'test-results/analysis-history.png',
      fullPage: true
    });
  });

});
