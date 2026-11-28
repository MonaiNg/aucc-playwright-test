import { expect, test, type Page } from '@playwright/test';

const HOME = 'index.php?lang=en';
const SIGN_IN = 'index.php?p=signin&role=user';
const SIGN_UP = 'index.php?p=register&lang=en';

async function openHome(page: Page) {
  await page.goto(HOME);
}

async function openSignIn(page: Page) {
  await page.goto(SIGN_IN);
}

async function openSignUp(page: Page) {
  await page.route('**/register_save.php', (route) => route.abort());
  await page.goto(SIGN_UP);
}

async function fillValidRegistrationFields(
  page: Page,
  password: string,
  confirmPassword: string,
) {
  await page.locator('#email').fill('user@test.com');
  await expect(page.locator('#emailFeedback')).toContainText(/available|already registered/i);
  await page.locator('#pwd').fill(password);
  await page.locator('#confirmPwd').fill(confirmPassword);
  await page.locator('[name="thPrefix"]').fill('นาย');
  await page.locator('[name="thName"]').fill('ทดสอบ ระบบ');
  await page.locator('[name="enPrefix"]').fill('Mr.');
  await page.locator('[name="enName"]').fill('Test User');
  await page.locator('#universitySearch').fill('Chulalongkorn University');
  await page.locator('#faculty').fill('Testing');
  await page.locator('#gender1').check();
  await page.locator('select[name="register_type"]').selectOption('1');

  await page.evaluate(() => {
    const university = document.querySelector<HTMLSelectElement>('#universitySelect');
    if (!university) throw new Error('University selector was not found');
    university.value = '1';
  });
}

async function runRegistrationValidation(page: Page) {
  return page.evaluate(() => {
    const form = document.querySelector<HTMLFormElement>('#registrationForm');
    if (!form) throw new Error('Registration form was not found');

    const event = new Event('submit', { bubbles: true, cancelable: true });
    form.dispatchEvent(event);
    return event.defaultPrevented;
  });
}

test.describe('1. Access Gateway', () => {
  test('AUCC_TC001 - Role Selection - Presenter', async ({ page }) => {
    await openHome(page);
    await page.locator('a[href="index.php?p=signin&role=user"]').click();

    await expect(page).toHaveURL(/p=signin&role=user/);
    await expect(page.getByRole('heading', { name: 'Presenter / Participant' })).toBeVisible();
  });

  test('AUCC_TC002 - Role Selection - Reviewer', async ({ page }) => {
    await openHome(page);
    await page.locator('a[href="index.php?p=signin&role=reviewer"]').click();

    await expect(page).toHaveURL(/p=signin&role=reviewer/);
    await expect(page.getByRole('heading', { name: 'Reviewer / Chair' })).toBeVisible();
  });

  test('AUCC_TC003 - Role Selection - Admin', async ({ page }) => {
    await openHome(page);
    await page.locator('a[href="index.php?p=signin&role=admin"]').click();

    await expect(page).toHaveURL(/p=signin&role=admin/);
    await expect(page.getByRole('heading', { name: 'Administrator' })).toBeVisible();
  });
});

test.describe('2. Authentication', () => {
  test('AUCC_TC004 - Successful Sign in (Happy Path)', async ({ page }) => {
    test.skip(true, 'Production safety: do not attempt a successful sign-in on the live system.');
    await openSignIn(page);
  });

  test('AUCC_TC005 - Invalid Password (Negative Path)', async ({ page }) => {
    await openSignIn(page);
    await page.locator('#email').fill('valid@test.com');
    await page.locator('#pwd').fill('wrongPass');
    await page.locator('button[type="submit"]').click();

    await expect(page.getByText(/Invalid credentials/i)).toBeVisible();
  });

  test('AUCC_TC006 - Unregistered Email (Negative Path)', async ({ page }) => {
    await openSignIn(page);
    await page.locator('#email').fill('unknown@test.com');
    await page.locator('#pwd').fill('valid1234');
    await page.locator('button[type="submit"]').click();

    await expect(page.getByText('No account was found for the selected user type.')).toBeVisible();
  });

  test('AUCC_TC007 - Empty Fields (Negative Path)', async ({ page }) => {
    await openSignIn(page);
    await page.locator('button[type="submit"]').click();

    await expect.poll(() =>
      page.locator('#email').evaluate((input: HTMLInputElement) => input.validity.valueMissing),
    ).toBe(true);
    await expect.poll(() =>
      page.locator('#pwd').evaluate((input: HTMLInputElement) => input.validity.valueMissing),
    ).toBe(true);
    await expect(page).toHaveURL(/p=signin&role=user$/);
  });

  test('AUCC_TC008 - Empty Password Only', async ({ page }) => {
    await openSignIn(page);
    await page.locator('#email').fill('valid@test.com');
    await page.locator('button[type="submit"]').click();

    await expect.poll(() =>
      page.locator('#pwd').evaluate((input: HTMLInputElement) => input.validity.valueMissing),
    ).toBe(true);
    await expect(page).toHaveURL(/p=signin&role=user$/);
  });

  test('AUCC_TC009 - Successful Registration (Happy Path)', async ({ page }) => {
    test.skip(true, 'Production safety: never submit a real registration on the live system.');
    await openSignUp(page);
  });

  test('AUCC_TC010 - Existing Email (Negative Path)', async ({ page }) => {
    await openSignUp(page);
    await page.locator('#email').fill('used@test.com');

    await expect(page.locator('#emailFeedback')).toContainText(
      'This email is already registered in the system.',
    );
  });

  test('AUCC_TC011 - Password Mismatch (Negative Path)', async ({ page }) => {
    await openSignUp(page);
    await fillValidRegistrationFields(page, '123456', 'abcdef');
    await runRegistrationValidation(page);

    await expect(page.locator('#confirmPwdFeedback')).toContainText(
      'Password and Confirm Password do not match.',
    );
  });

  test('AUCC_TC012 - Missing Required Fields (Negative Path)', async ({ page }) => {
    await openSignUp(page);
    await page.locator('#registrationSubmit').click();

    await expect.poll(() =>
      page
        .locator('#registrationForm [required]')
        .first()
        .evaluate((input: HTMLInputElement) => input.validity.valueMissing),
    ).toBe(true);
    await expect(page).toHaveURL(/p=register&lang=en$/);
  });

  test('AUCC_TC013 - Invalid Email Format', async ({ page }) => {
    await openSignUp(page);
    await page.locator('#email').fill('wrongformat.com');
    await runRegistrationValidation(page);

    await expect(page.locator('#emailFeedback')).toContainText(
      'Please enter a valid email address.',
    );
  });

  test('AUCC_TC014 - Weak Password', async ({ page }) => {
    await openSignUp(page);
    await page.locator('#pwd').fill('123');
    await page.locator('#registrationSubmit').click();

    await expect(page.locator('#pwdFeedback')).toContainText(
      'Password must be at least 8 characters and contain both letters and numbers.',
    );
  });

  test('AUCC_TC015 - Space Validation in Email', async ({ page }) => {
    await openSignUp(page);
    await page.locator('#email').fill(' user@test.com ');

    await expect(page.locator('input#email[name="email"]')).toHaveValue('user@test.com');
  });

  test('AUCC_TC016 - Unchecked Terms & Conditions', async ({ page }) => {
    await openSignUp(page);

    await expect(page.locator('#registrationForm input[type="checkbox"]')).toHaveCount(1);
    await expect(page.getByText(/Terms\s*&\s*Conditions/i)).toBeVisible();
  });
});

test.describe('3. Language Switch', () => {
  test('AUCC_TC017 - Switch to TH (Happy Path)', async ({ page }) => {
    await openHome(page);
    await page.locator('.portal-language-switch a[href="index.php?lang=th"]').click();

    await expect(page).toHaveURL(/lang=th/);
    await expect(
      page.getByText(
        'เลือกประเภทผู้ใช้งานเพื่อเข้าสู่พื้นที่ทำงานที่เหมาะกับบทบาทของคุณ ด้วยระบบที่ปลอดภัย รวดเร็ว และใช้งานง่าย',
      ),
    ).toBeVisible();
  });

  test('AUCC_TC018 - Switch to EN (Happy Path)', async ({ page }) => {
    await page.goto('index.php?lang=th');
    await page.locator('.portal-language-switch a[href="index.php?lang=en"]').click();

    await expect(page).toHaveURL(/lang=en/);
    await expect(page.getByText('Choose your user type to enter the workspace designed for your role.')).toBeVisible();
  });

  test('AUCC_TC019 - Language Persistence', async ({ page }) => {
    await openHome(page);
    await page.locator('.portal-language-switch a[href="index.php?lang=th"]').click();
    await page.locator('a[href="index.php?p=signin&role=user"]').click();
    await page.locator('a[href="index.php?p=register"]:not(.btn)').click();

    await expect(page).toHaveURL(/p=register/);
    await expect(page.getByText('โปรดอ่านก่อนกรอกแบบฟอร์มลงทะเบียน')).toBeVisible();
  });

  test('AUCC_TC020 - Rapid Toggle Test', async ({ page }) => {
    await openHome(page);
    await page.evaluate(() => {
      const english = document.querySelector<HTMLAnchorElement>(
        '.portal-language-switch a[href="index.php?lang=en"]',
      );
      const thai = document.querySelector<HTMLAnchorElement>(
        '.portal-language-switch a[href="index.php?lang=th"]',
      );
      if (!english || !thai) throw new Error('Language switch links were not found');

      for (let click = 0; click < 10; click += 1) {
        (click % 2 === 0 ? english : thai).click();
      }
    });

    await expect(page).toHaveURL(/lang=th/);
    await expect(page.locator('.portal-language-switch a.is-active')).toHaveText('TH');
    await expect(
      page.getByText(
        'เลือกประเภทผู้ใช้งานเพื่อเข้าสู่พื้นที่ทำงานที่เหมาะกับบทบาทของคุณ ด้วยระบบที่ปลอดภัย รวดเร็ว และใช้งานง่าย',
        { exact: true },
      ),
    ).toBeVisible();
  });
});
