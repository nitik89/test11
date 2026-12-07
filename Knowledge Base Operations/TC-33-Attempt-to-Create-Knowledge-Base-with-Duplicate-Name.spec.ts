import { leapwork } from "./leapwork";

leapwork.variables.set("email", "tester_kb_duplicate@example.com", leapwork.storage.LOCAL);
const lw__email = leapwork.variables.get("email", leapwork.storage.LOCAL) as string;

// ai-studio-step-id: pw6rqj8g00
await leapwork.step("Click the Create account button on the Leapwork Play sign-up page.", async () => {
    // Click button "Create account"
    await page.getByRole('button', { name: 'Create account' }).click();
}, { relativeXpath: ".//section/div/div/div/div[2]/button" });

// ai-studio-step-id: pworkaxj00
await leapwork.step(`Fill the Email field with ${lw__email} on the Leapwork Play signup page.`, async () => {
    // Fill textbox "Email"
    await page.getByRole('textbox', { name: 'Email' }).fill(String(lw__email));
}, { action: "input", relativeXpath: "//*[@id=\"field-_r_4___control\"]" });

// ai-studio-step-id: pw13heofu0
await leapwork.step("Click the \"Sign up with email\" button on the Leapwork Play signup page.", async () => {
    // Click button "Sign up with email"
    await page.getByRole('button', { name: 'Sign up with email' }).click();
}, { action: "click", relativeXpath: ".//section/div/div/div/form/button" });

// ai-studio-step-id: pwf14hj900
await leapwork.step("Fill the Password field with SecurePass123! on the Leapwork Play signup page", async () => {
    // Fill textbox "Password"
    await page.getByRole('textbox', { name: 'Password', exact: true }).fill(leapwork.variables.getSecret("pwd_PzfWDjgb"));
}, { action: "input", relativeXpath: "//*[@id=\"field-_r_5___control\"]" });

// ai-studio-step-id: pwa1z71y00
await leapwork.step("Fill the Confirm password field with 'SecurePass123!' on the Leapwork Play signup page.", async () => {
    // Fill textbox "Confirm password"
    await page.getByRole('textbox', { name: 'Confirm password' }).fill(leapwork.variables.getSecret("pwd_PtsbRuBX"));
}, { action: "input", relativeXpath: "//*[@id=\"field-_r_6___control\"]" });

// ai-studio-step-id: pw1mgl81z0
await leapwork.step("Click the Create account button on the Leapwork Play sign-up page.", async () => {
    // Click button "Create account"
    await page.getByRole('button', { name: 'Create account' }).click();
}, { action: "click", relativeXpath: ".//section/div/div/div/form/button" });

// ai-studio-step-id: pw2w5vfw00
await leapwork.step("Click the \"Skip for now\" button on the Leapwork Play Mission Control page.", async () => {
    // Click button "Skip for now"
    await page.getByRole('button', { name: 'Skip for now' }).click();
}, { action: "click", relativeXpath: ".//div/div/div[3]/div[2]/div/button[2]" });

// ai-studio-step-id: pw16y6b2n0
await leapwork.step("Click the Explorer button on the Leapwork Play Mission Control page", async () => {
    // Click button "Explorer"
    await page.getByRole('button', { name: 'Explorer' }).click();
}, { action: "click", relativeXpath: ".//div[3]/div[3]/div[1]/div[1]/div/button[@aria-label=\"Explorer\"]" });

// ai-studio-step-id: pw5cuepw00
await leapwork.step("Click the My Team item in the explorer menu on the Leapwork Play page.", async () => {
    // Click "My Team"
    await page.locator('div').filter({ hasText: /^My Team$/ }).click();
}, { action: "click", relativeXpath: ".//div[1]/div[2]/div[2]/div[3]/div[1]/div[1]" });
