# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: aucc.spec.ts >> 2. Authentication >> AUCC_TC005 - Invalid Password (Negative Path)
- Location: tests\aucc.spec.ts:88:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText(/Invalid credentials/i)
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByText(/Invalid credentials/i) with timeout 5000ms
  - waiting for getByText(/Invalid credentials/i)

```

```yaml
- banner:
  - heading " AUCC Submission System" [level=2]:
    - link " AUCC Submission System":
      - /url: index.php
      - text: 
      - strong: AUCC
      - text: Submission System
  - navigation:
    - list:
      - listitem:
        - link " Home":
          - /url: index.php
      - listitem:
        - link " User Manual":
          - /url: docs/AUCC_User_Manual.pdf
      - listitem:
        - link " Sign up":
          - /url: index.php?p=register
      - listitem:
        - link "EN":
          - /url: index.php?p=signin&authen=notfound&role=user&lang=en
        - link "TH":
          - /url: index.php?p=signin&authen=notfound&role=user&lang=th
- main:
  - link " Back to user type selection":
    - /url: index.php
  - text:  AUCC2027 SYSTEM 
  - paragraph: USER & PRESENTER
  - heading "Presenter / Participant" [level=1]
  - paragraph: Access paper submission, registration and your personal status tracking.
  - text:  Submit and update papers  Track decisions and payments  Protected account authentication SIGN IN
  - heading " Sign in" [level=2]
  - paragraph: Enter your account details to continue.
  - text:  No account was found for the selected user type.  Email 
  - textbox " Email":
    - /placeholder: you@example.com
  - text:  Password
  - link " Forgot password?":
    - /url: index.php?p=forgetpassword
  - text: 
  - textbox " Password":
    - /placeholder: Enter your password
  - button "แสดงรหัสผ่าน": 
  - button " User Sign in "
  - text: No account yet?
  - link " Create an account":
    - /url: index.php?p=register
  - text:  Passwords are never stored in readable form.
- contentinfo:
  - text:  © 2026
  - strong: AUCC2027 Submission System
  - text:  Secure Conference Digital Platform
```

# Test source

```ts
  1   | import { expect, test, type Page } from '@playwright/test';
  2   | 
  3   | const HOME = 'index.php?lang=en';
  4   | const SIGN_IN = 'index.php?p=signin&role=user';
  5   | const SIGN_UP = 'index.php?p=register&lang=en';
  6   | 
  7   | async function openHome(page: Page) {
  8   |   await page.goto(HOME);
  9   | }
  10  | 
  11  | async function openSignIn(page: Page) {
  12  |   await page.goto(SIGN_IN);
  13  | }
  14  | 
  15  | async function openSignUp(page: Page) {
  16  |   await page.route('**/register_save.php', (route) => route.abort());
  17  |   await page.goto(SIGN_UP);
  18  | }
  19  | 
  20  | async function fillValidRegistrationFields(
  21  |   page: Page,
  22  |   password: string,
  23  |   confirmPassword: string,
  24  | ) {
  25  |   await page.locator('#email').fill('user@test.com');
  26  |   await expect(page.locator('#emailFeedback')).toContainText(/available|already registered/i);
  27  |   await page.locator('#pwd').fill(password);
  28  |   await page.locator('#confirmPwd').fill(confirmPassword);
  29  |   await page.locator('[name="thPrefix"]').fill('นาย');
  30  |   await page.locator('[name="thName"]').fill('ทดสอบ ระบบ');
  31  |   await page.locator('[name="enPrefix"]').fill('Mr.');
  32  |   await page.locator('[name="enName"]').fill('Test User');
  33  |   await page.locator('#universitySearch').fill('Chulalongkorn University');
  34  |   await page.locator('#faculty').fill('Testing');
  35  |   await page.locator('#gender1').check();
  36  |   await page.locator('select[name="register_type"]').selectOption('1');
  37  | 
  38  |   await page.evaluate(() => {
  39  |     const university = document.querySelector<HTMLSelectElement>('#universitySelect');
  40  |     if (!university) throw new Error('University selector was not found');
  41  |     university.value = '1';
  42  |   });
  43  | }
  44  | 
  45  | async function runRegistrationValidation(page: Page) {
  46  |   return page.evaluate(() => {
  47  |     const form = document.querySelector<HTMLFormElement>('#registrationForm');
  48  |     if (!form) throw new Error('Registration form was not found');
  49  | 
  50  |     const event = new Event('submit', { bubbles: true, cancelable: true });
  51  |     form.dispatchEvent(event);
  52  |     return event.defaultPrevented;
  53  |   });
  54  | }
  55  | 
  56  | test.describe('1. Access Gateway', () => {
  57  |   test('AUCC_TC001 - Role Selection - Presenter', async ({ page }) => {
  58  |     await openHome(page);
  59  |     await page.locator('a[href="index.php?p=signin&role=user"]').click();
  60  | 
  61  |     await expect(page).toHaveURL(/p=signin&role=user/);
  62  |     await expect(page.getByRole('heading', { name: 'Presenter / Participant' })).toBeVisible();
  63  |   });
  64  | 
  65  |   test('AUCC_TC002 - Role Selection - Reviewer', async ({ page }) => {
  66  |     await openHome(page);
  67  |     await page.locator('a[href="index.php?p=signin&role=reviewer"]').click();
  68  | 
  69  |     await expect(page).toHaveURL(/p=signin&role=reviewer/);
  70  |     await expect(page.getByRole('heading', { name: 'Reviewer / Chair' })).toBeVisible();
  71  |   });
  72  | 
  73  |   test('AUCC_TC003 - Role Selection - Admin', async ({ page }) => {
  74  |     await openHome(page);
  75  |     await page.locator('a[href="index.php?p=signin&role=admin"]').click();
  76  | 
  77  |     await expect(page).toHaveURL(/p=signin&role=admin/);
  78  |     await expect(page.getByRole('heading', { name: 'Administrator' })).toBeVisible();
  79  |   });
  80  | });
  81  | 
  82  | test.describe('2. Authentication', () => {
  83  |   test('AUCC_TC004 - Successful Sign in (Happy Path)', async ({ page }) => {
  84  |     test.skip(true, 'Production safety: do not attempt a successful sign-in on the live system.');
  85  |     await openSignIn(page);
  86  |   });
  87  | 
  88  |   test('AUCC_TC005 - Invalid Password (Negative Path)', async ({ page }) => {
  89  |     await openSignIn(page);
  90  |     await page.locator('#email').fill('valid@test.com');
  91  |     await page.locator('#pwd').fill('wrongPass');
  92  |     await page.locator('button[type="submit"]').click();
  93  | 
> 94  |     await expect(page.getByText(/Invalid credentials/i)).toBeVisible();
      |                                                          ^ Error: expect(locator).toBeVisible() failed
  95  |   });
  96  | 
  97  |   test('AUCC_TC006 - Unregistered Email (Negative Path)', async ({ page }) => {
  98  |     await openSignIn(page);
  99  |     await page.locator('#email').fill('unknown@test.com');
  100 |     await page.locator('#pwd').fill('valid1234');
  101 |     await page.locator('button[type="submit"]').click();
  102 | 
  103 |     await expect(page.getByText('No account was found for the selected user type.')).toBeVisible();
  104 |   });
  105 | 
  106 |   test('AUCC_TC007 - Empty Fields (Negative Path)', async ({ page }) => {
  107 |     await openSignIn(page);
  108 |     await page.locator('button[type="submit"]').click();
  109 | 
  110 |     await expect.poll(() =>
  111 |       page.locator('#email').evaluate((input: HTMLInputElement) => input.validity.valueMissing),
  112 |     ).toBe(true);
  113 |     await expect.poll(() =>
  114 |       page.locator('#pwd').evaluate((input: HTMLInputElement) => input.validity.valueMissing),
  115 |     ).toBe(true);
  116 |     await expect(page).toHaveURL(/p=signin&role=user$/);
  117 |   });
  118 | 
  119 |   test('AUCC_TC008 - Empty Password Only', async ({ page }) => {
  120 |     await openSignIn(page);
  121 |     await page.locator('#email').fill('valid@test.com');
  122 |     await page.locator('button[type="submit"]').click();
  123 | 
  124 |     await expect.poll(() =>
  125 |       page.locator('#pwd').evaluate((input: HTMLInputElement) => input.validity.valueMissing),
  126 |     ).toBe(true);
  127 |     await expect(page).toHaveURL(/p=signin&role=user$/);
  128 |   });
  129 | 
  130 |   test('AUCC_TC009 - Successful Registration (Happy Path)', async ({ page }) => {
  131 |     test.skip(true, 'Production safety: never submit a real registration on the live system.');
  132 |     await openSignUp(page);
  133 |   });
  134 | 
  135 |   test('AUCC_TC010 - Existing Email (Negative Path)', async ({ page }) => {
  136 |     await openSignUp(page);
  137 |     await page.locator('#email').fill('used@test.com');
  138 | 
  139 |     await expect(page.locator('#emailFeedback')).toContainText(
  140 |       'This email is already registered in the system.',
  141 |     );
  142 |   });
  143 | 
  144 |   test('AUCC_TC011 - Password Mismatch (Negative Path)', async ({ page }) => {
  145 |     await openSignUp(page);
  146 |     await fillValidRegistrationFields(page, '123456', 'abcdef');
  147 |     await runRegistrationValidation(page);
  148 | 
  149 |     await expect(page.locator('#confirmPwdFeedback')).toContainText(
  150 |       'Password and Confirm Password do not match.',
  151 |     );
  152 |   });
  153 | 
  154 |   test('AUCC_TC012 - Missing Required Fields (Negative Path)', async ({ page }) => {
  155 |     await openSignUp(page);
  156 |     await page.locator('#registrationSubmit').click();
  157 | 
  158 |     await expect.poll(() =>
  159 |       page
  160 |         .locator('#registrationForm [required]')
  161 |         .first()
  162 |         .evaluate((input: HTMLInputElement) => input.validity.valueMissing),
  163 |     ).toBe(true);
  164 |     await expect(page).toHaveURL(/p=register&lang=en$/);
  165 |   });
  166 | 
  167 |   test('AUCC_TC013 - Invalid Email Format', async ({ page }) => {
  168 |     await openSignUp(page);
  169 |     await page.locator('#email').fill('wrongformat.com');
  170 |     await runRegistrationValidation(page);
  171 | 
  172 |     await expect(page.locator('#emailFeedback')).toContainText(
  173 |       'Please enter a valid email address.',
  174 |     );
  175 |   });
  176 | 
  177 |   test('AUCC_TC014 - Weak Password', async ({ page }) => {
  178 |     await openSignUp(page);
  179 |     await page.locator('#pwd').fill('123');
  180 |     await page.locator('#registrationSubmit').click();
  181 | 
  182 |     await expect(page.locator('#pwdFeedback')).toContainText(
  183 |       'Password must be at least 8 characters and contain both letters and numbers.',
  184 |     );
  185 |   });
  186 | 
  187 |   test('AUCC_TC015 - Space Validation in Email', async ({ page }) => {
  188 |     await openSignUp(page);
  189 |     await page.locator('#email').fill(' user@test.com ');
  190 | 
  191 |     await expect(page.locator('input#email[name="email"]')).toHaveValue('user@test.com');
  192 |   });
  193 | 
  194 |   test('AUCC_TC016 - Unchecked Terms & Conditions', async ({ page }) => {
```