# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: aucc.spec.ts >> 2. Authentication >> AUCC_TC016 - Unchecked Terms & Conditions
- Location: tests\aucc.spec.ts:194:3

# Error details

```
Error: expect(locator).toHaveCount(expected) failed

Locator:  locator('#registrationForm input[type="checkbox"]')
Expected: 1
Received: 0
Timeout:  5000ms

Call log:
  - Expect "toHaveCount" locator('#registrationForm input[type="checkbox"]') with timeout 5000ms
  - waiting for locator('#registrationForm input[type="checkbox"]')
    14 × locator resolved to 0 elements
       - unexpected value "0"

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - text: 
  - banner [ref=e2]:
    - generic [ref=e3]:
      - heading [level=2] [ref=e4]:
        - link " AUCC Submission System" [ref=e5] [cursor=pointer]:
          - /url: index.php
          - generic [ref=e6]: 
          - generic [ref=e7]:
            - strong [ref=e8]: AUCC
            - generic [ref=e9]: Submission System
      - navigation [ref=e10]:
        - list [ref=e11]:
          - listitem [ref=e12]:
            - link " Home" [ref=e13] [cursor=pointer]:
              - /url: index.php
              - generic [ref=e14]: 
              - text: Home
          - listitem [ref=e15]:
            - link " User Manual" [ref=e16] [cursor=pointer]:
              - /url: docs/AUCC_User_Manual.pdf
              - generic [ref=e17]: 
              - text: User Manual
          - listitem [ref=e18]:
            - link " Sign up" [ref=e19] [cursor=pointer]:
              - /url: index.php?p=register
              - generic [ref=e20]: 
              - text: Sign up
          - listitem [ref=e21]:
            - generic "Language" [ref=e22]:
              - link "EN" [ref=e23] [cursor=pointer]:
                - /url: index.php?p=register&lang=en
              - link "TH" [ref=e24] [cursor=pointer]:
                - /url: index.php?p=register&lang=th
  - main [ref=e25]:
    - generic [ref=e31]:
      - heading " Sign up" [level=2] [ref=e33]:
        - generic [ref=e34]: 
        - text: Sign up
      - text:  
      - alert [ref=e35]:
        - generic [ref=e36]:
          - generic [ref=e37]: 
          - generic [ref=e38]:
            - heading "Please read before completing the registration form" [level=5] [ref=e39]
            - paragraph [ref=e40]: This registration is only for students and lecturers who wish to attend the conference or submit their work.
            - paragraph [ref=e41]: "* For group submissions, at least one author must register in this system."
      - generic [ref=e42]:
        - generic [ref=e43]:
          - heading " Account Information" [level=5] [ref=e44]:
            - generic [ref=e45]: 
            - text: Account Information
          - generic [ref=e46]:
            - generic [ref=e47]:
              - generic [ref=e48]: 
              - text: Email
            - generic [ref=e49]:
              - generic [ref=e50]: 
              - textbox "you@example.com" [ref=e52]
          - generic [ref=e54]:
            - generic [ref=e55]:
              - generic [ref=e56]: 
              - text: Password At least 8 characters with letters and numbers
            - generic [ref=e57]:
              - generic [ref=e58]: 
              - textbox "Password" [ref=e60]
          - generic [ref=e61]:
            - generic [ref=e62]:
              - generic [ref=e63]: 
              - text: Confirm Password
            - generic [ref=e64]:
              - generic [ref=e65]: 
              - textbox "Confirm Password" [ref=e67]
        - heading " Personal Information" [level=5] [ref=e68]:
          - generic [ref=e69]: 
          - text: Personal Information
        - generic [ref=e70]:
          - textbox "Prefix (Thai)" [ref=e72]
          - textbox "Full name (Thai)" [ref=e74]
          - textbox "Prefix (English)" [ref=e76]
          - textbox "Full name (English)" [ref=e78]
        - generic [ref=e79]:
          - generic [ref=e80]:
            - generic [ref=e81]: 
            - text: University *
          - combobox " University *" [ref=e83]
        - generic [ref=e84]:
          - generic [ref=e85]:
            - generic [ref=e86]: 
            - text: Faculty / Department *
          - textbox " Faculty / Department *" [ref=e87]:
            - /placeholder: Enter faculty or department
        - generic [ref=e88]:
          - generic [ref=e89]:
            - generic [ref=e90]: 
            - text: Is your organization an AUCC MOU member?
          - paragraph [ref=e91]: Please ask your advisor.
          - generic [ref=e92]:
            - radio "No" [checked] [ref=e93]
            - generic [ref=e94]: "No"
          - generic [ref=e95]:
            - radio "Yes" [ref=e96]
            - generic [ref=e97]: "Yes"
          - generic [ref=e98]:
            - generic [ref=e99]:
              - generic [aria-hidden] [ref=e100]: 
              - text: Organization for Follow-up (Optional)
            - paragraph [ref=e101]: Select an organization here if you want your organization to include you in its summaries and follow up with you.
            - combobox "Organization for Follow-up (Optional)" [ref=e102]:
              - option "Select an organization (optional)" [selected]
              - option "** Mahasarakham Business School, MSU"
              - option "Faculty of Education, Thonburi Rajabhat University"
              - option "Faculty of Industrial Education, Rajamangala University of Technology Suvarnabhumi Suphan Buri Center"
              - option "Faculty of Business Administration and Information Technology, Rajamangala University of Technology Suvarnabhumi, Nonthaburi Center"
              - option "**Faculty of Business Administration and Information Technology, Rajamangala University of Technology Suvarnabhumi (Phranakhon Si Ayutthaya Vasukri Center)"
              - option "** Faculty of Business Administration and Information Technology, Rajamangala University of Technology Suvarnabhumi (RMUTSB)"
              - option "Faculty of Business Administration and Information Technology, Rajamangala University of Technology Suvarnabhumi, Hantra Center"
              - option "Faculty of Management Science, Thonburi Rajabhat University"
              - option "Faculty of Information Science, Maha Sarakham University"
              - option "Faculty of Information Technology, Maha Sarakham Rajabhat University"
              - option "Faculty of Science, CMKL University"
              - option "Maehongson College, ChiangMai Rajabhat University"
              - option "Faculty of Industrial Education and Technology, Rajamangala University of Technology Srivijaya"
              - option "Faculty of Business Administration , Rajamangala University of Technology Rattanakosin Bimikit Empire"
              - option "Faculty of Business Administration, Rajamangala University of Technology Rattanakosin Wang Klai Kangwon Campus"
              - option "Faculty of Business Administration, Rajamangala University of Technology Rattanakosin Salaya Campus"
              - option "Faculty of Business Administration, Rajamangala University of Technology Srivijaya"
              - option "Faculty of Business Administration, University of Technology Isan Nakhon Ratchasima Campus"
              - option "Faculty of Business Administration and Management, Ubon Ratchathani Rajabhat University"
              - option "Faculty of Business Administration and Information Technology, Rajamangala University of Technology Tawan-Ok Chakrapong Phuwanat Campus"
              - option "Faculty of Management Sciences, Kalasin University"
              - option "Faculty of Computer Science and Information Technology, Rambhai Barni Rajabhat University"
              - option "Faculty of Management Science, Nakhon Sawan Rajabhat University"
              - option "Faculty of Management Science, Pibulsongkram Rajabhat University"
              - option "Faculty of Management Science, Thepsatri Rajabhat University"
              - option "Faculy of management sciences and information technology Nakhon Phanom University"
              - option "Faculty of Information Science, Burapha University Chonburi Campus"
              - option "Faculty of Science, Naresuan University"
              - option "Faculty of Science, Chandrakasem Rajabhat University"
              - option "Faculty of Science, Ramkhamhaeng University"
              - option "Faculty of Science, Silpakorn University"
              - option "Faculty of Science, Kasetsart University Bangkhen Campus"
              - option "Faculty of Science, King Mongkut's Institute of Technology Ladkrabang"
              - option "Faculty of Science, Kasetsart University Sriracha Campus"
              - option "Faculty of Science and Engineering, Kasetsart University, Chaloem Phrakiat Campus, Sakon Nakhon"
              - option "Faculty of Science and Arts, Burapha University Chanthaburi Campus"
              - option "Faculty of Sciences and Liberal Arts, Rajamangala University of Technology Isan, Nakhon Ratchasima Campus"
              - option "Faculty of Science and Social Sciences, Burapha University Sakaeo Campus"
              - option "Faculty of Science and Technology, Thammasat University"
              - option "Faculty of Science and Technology, Thonburi Rajabhat University"
              - option "Faculty of Science and Technology, Nakhon Pathom Rajabhat University"
              - option "Faculty of Science and Technology, Nakhon Ratchasima Rajabhat University"
              - option "Faculty of Science and Technology, Nakhon Sawan Rajabhat University"
              - option "Faculty of Science and Technology, Bansomdejchaopraya Rajabhat University"
              - option "Faculty of Science and Technology, Phranakhon Si Ayutthaya Rajabhat University"
              - option "Faculty of Science and Technology, Pibulsongkram Rajabhat University"
              - option "Faculty of Science and Technology, Rajanakarin Rajabhat University"
              - option "Faculty of Science and Technology, Uttaradit Rajabhat University"
              - option "Faculty of Science and Technology, Phetchabun Rajabhat University"
              - option "Faculty of Science and Technology, Suan Dusit University"
              - option "Faculty of Science and Technology, Rajamangala University of Technology Tawan-Ok Bang Phra Campus"
              - option "Faculty of Science and Technology, Rajamangala University of Technology Srivijaya, Nakhon Si Thammarat Campus"
              - option "Faculty of Engineering, Rajamangala University of Technology Srivijaya, Songkhla Campus"
              - option "Faculty of Business Administration, Chaiyaphum Rajabhat University"
              - option "Faculty of Arts and Sciences, Kasetsart University Kamphaeng Saen Campus"
              - option "Faculty of Industry and Technology, Rajamangala University of Technology Isan Sakon Nakhon Campus"
              - option "Faculty of Management Technology, Rajamangala University of Technology Srivijaya Nakhon Si Thammarat Campus"
              - option "Faculty of Management Technology, Rajamangala University of Technology Isan Surin Campus"
              - option "Faculty of Digital Technology, Chiang Rai Rajabhat University"
              - option "Faculty of Social Technology, Rajamangala University of Technology Tawan-Ok Chanthaburi Campus"
              - option "Faculty of Information Technology, Sripatum University Chonburi Campus"
              - option "Faculty of Information Technology, Sripatum University Bang Khen Campus"
              - option "Faculty of Engineering and Industrial Technology, Pibulsongkram Rajabhat University"
              - option "Faculty of Industrial Technology, Lampang Rajabhat University"
              - option "Faculty of Industrial Technology, Surindra Rajabhat University"
              - option "Faculty of Industrial Technology, Ubon Ratchathani Rajabhat University"
              - option "Faculty of Technology and Industrial Management, King Mongkut's University of Technology North Bangkok, Prachinburi Campus"
              - option "College of Computing, Khon Kaen University"
              - option "College of Industrial Technology and Management Rajamangala University of Technology Srivijaya"
              - option "Electrical Engineering Academic Association (Thailand)"
        - generic [ref=e103]:
          - generic [ref=e104]:
            - generic [ref=e105]: 
            - text: Gender
          - generic [ref=e106]:
            - radio "Male" [ref=e107]
            - generic [ref=e108]: Male
          - generic [ref=e109]:
            - radio "Female" [ref=e110]
            - generic [ref=e111]: Female
          - generic [ref=e112]:
            - radio "Other" [ref=e113]
            - generic [ref=e114]: Other
        - generic [ref=e115]:
          - generic [ref=e116]:
            - generic [ref=e117]:
              - generic [ref=e118]: 
              - text: Mobile (Optional)
            - textbox "Mobile Number" [ref=e119]
          - generic [ref=e120]:
            - generic [ref=e121]:
              - generic [ref=e122]: 
              - text: Registration Type
            - combobox [ref=e123]:
              - option "Select Registration Type" [selected]
              - option "Presenter (Paper Submission)"
              - option "Student Participant"
              - option "Lecturer / General Participant"
        - generic [ref=e124]:
          - button " Submit" [ref=e125] [cursor=pointer]:
            - generic [ref=e126]: 
            - text: Submit
          - button " Cancel" [ref=e127] [cursor=pointer]:
            - generic [ref=e128]: 
            - text: Cancel
  - contentinfo [ref=e129]:
    - generic [ref=e130]:
      - generic [ref=e131]:
        - generic [ref=e132]: 
        - text: © 2026
        - strong [ref=e133]: AUCC2027 Submission System
      - generic [ref=e134]:
        - generic [ref=e135]: 
        - text: Secure Conference Digital Platform
  - text: 
```

# Test source

```ts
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
  195 |     await openSignUp(page);
  196 | 
> 197 |     await expect(page.locator('#registrationForm input[type="checkbox"]')).toHaveCount(1);
      |                                                                            ^ Error: expect(locator).toHaveCount(expected) failed
  198 |     await expect(page.getByText(/Terms\s*&\s*Conditions/i)).toBeVisible();
  199 |   });
  200 | });
  201 | 
  202 | test.describe('3. Language Switch', () => {
  203 |   test('AUCC_TC017 - Switch to TH (Happy Path)', async ({ page }) => {
  204 |     await openHome(page);
  205 |     await page.locator('.portal-language-switch a[href="index.php?lang=th"]').click();
  206 | 
  207 |     await expect(page).toHaveURL(/lang=th/);
  208 |     await expect(
  209 |       page.getByText(
  210 |         'เลือกประเภทผู้ใช้งานเพื่อเข้าสู่พื้นที่ทำงานที่เหมาะกับบทบาทของคุณ ด้วยระบบที่ปลอดภัย รวดเร็ว และใช้งานง่าย',
  211 |       ),
  212 |     ).toBeVisible();
  213 |   });
  214 | 
  215 |   test('AUCC_TC018 - Switch to EN (Happy Path)', async ({ page }) => {
  216 |     await page.goto('index.php?lang=th');
  217 |     await page.locator('.portal-language-switch a[href="index.php?lang=en"]').click();
  218 | 
  219 |     await expect(page).toHaveURL(/lang=en/);
  220 |     await expect(page.getByText('Choose your user type to enter the workspace designed for your role.')).toBeVisible();
  221 |   });
  222 | 
  223 |   test('AUCC_TC019 - Language Persistence', async ({ page }) => {
  224 |     await openHome(page);
  225 |     await page.locator('.portal-language-switch a[href="index.php?lang=th"]').click();
  226 |     await page.locator('a[href="index.php?p=signin&role=user"]').click();
  227 |     await page.locator('a[href="index.php?p=register"]:not(.btn)').click();
  228 | 
  229 |     await expect(page).toHaveURL(/p=register/);
  230 |     await expect(page.getByText('โปรดอ่านก่อนกรอกแบบฟอร์มลงทะเบียน')).toBeVisible();
  231 |   });
  232 | 
  233 |   test('AUCC_TC020 - Rapid Toggle Test', async ({ page }) => {
  234 |     await openHome(page);
  235 |     await page.evaluate(() => {
  236 |       const english = document.querySelector<HTMLAnchorElement>(
  237 |         '.portal-language-switch a[href="index.php?lang=en"]',
  238 |       );
  239 |       const thai = document.querySelector<HTMLAnchorElement>(
  240 |         '.portal-language-switch a[href="index.php?lang=th"]',
  241 |       );
  242 |       if (!english || !thai) throw new Error('Language switch links were not found');
  243 | 
  244 |       for (let click = 0; click < 10; click += 1) {
  245 |         (click % 2 === 0 ? english : thai).click();
  246 |       }
  247 |     });
  248 | 
  249 |     await expect(page).toHaveURL(/lang=th/);
  250 |     await expect(page.locator('.portal-language-switch a.is-active')).toHaveText('TH');
  251 |     await expect(
  252 |       page.getByText(
  253 |         'เลือกประเภทผู้ใช้งานเพื่อเข้าสู่พื้นที่ทำงานที่เหมาะกับบทบาทของคุณ ด้วยระบบที่ปลอดภัย รวดเร็ว และใช้งานง่าย',
  254 |         { exact: true },
  255 |       ),
  256 |     ).toBeVisible();
  257 |   });
  258 | });
  259 | 
```