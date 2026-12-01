// test-commit 125/200
import { leapwork } from "./leapwork";

leapwork.variables.set("searchAmazon", "laptop", leapwork.storage.LOCAL);
const lw__searchAmazon = leapwork.variables.get("searchAmazon", leapwork.storage.LOCAL) as string;
//hfdgbfdfdasfdvsdddsadvfdvf
leapwork.variables.set("orEnterAUsZipCode", "10001", leapwork.storage.LOCAL);
const lw__orEnterAUsZipCode = leapwork.variables.get("orEnterAUsZipCode", leapwork.storage.LOCAL) as string;

leapwork.configuration({
  timeoutMs: Number(
    leapwork.team.settings.get("timeoutMs")
    ?? leapwork.workspace.settings.get("timeoutMs")
  ) || 5000,
  enableSelfHeal:
    (leapwork.team.settings.get("enableSelfHeal")
      ?? leapwork.workspace.settings.get("enableSelfHeal")) !== "false",
  enableXpath:
    (leapwork.team.settings.get("enableXpath")
      ?? leapwork.workspace.settings.get("enableXpath")) !== "false",
  chromiumArgs:
    leapwork.team.settings.get("chromiumArgs")
      ?? leapwork.workspace.settings.get("chromiumArgs")
      ?? ["--deny-permission-prompts",
          "--disable-notifications"
        ],
  chromiumPrefs: leapwork.team.settings.get("chromiumPrefs")
      ?? leapwork.workspace.settings.get("chromiumPrefs")
      ?? { "credentials_enable_service": false,
          "profile":
          {
            "password_manager_enabled": false,
            "password_manager_leak_detection": false
          }
        },
});

// ai-studio-step-id: pw10ryrrg0
await leapwork.step("Open https://www.amazon.com/", async () => {
    // [Leapwork Play self-heal preserved previous code]
    // await page.goto("https://www.amazon.com/", { waitUntil: 'load' });
    // [/Leapwork Play self-heal preserved previous code]
    
    await page.goto('https://www.amazon.com/');
}, { action: "navigate" });

// ai-studio-step-id: pws0x0d500
await leapwork.step(`Fill the Search Amazon field with "${lw__searchAmazon}"`, async () => {
    // Fill searchbox "Search Amazon"
    await page.getByRole('searchbox', { name: 'Search Amazon' }).fill(String(lw__searchAmazon));
}, { action: "input", relativeXpath: "//*[@id=\"twotabsearchtextbox\"]" });

// ai-studio-step-id: pwbtpolo00
await leapwork.step("Click the Go button to search Amazon for \"laptop\"", async () => {
    // Click button "Go"
    await page.getByRole('button', { name: 'Go', exact: true }).click();
}, { action: "click", relativeXpath: "//*[@id=\"nav-search-submit-button\"]" });

// ai-studio-step-id: pw6o1nq100
await leapwork.step("Click the HP 15.6\" Laptop, Intel N150, 128GB + 1TB Cloud Storage product link in search results", async () => {
    // Click span
    await page.getByRole('link', { name: 'HP 15.6" Laptop, Intel N150,' }).click();
}, { action: "click", relativeXpath: ".//div/div/div[1]/a/h2[@aria-label='HP 15.6\" Laptop, Intel N150, 128GB + 1TB Cloud Storage, 1 Year Office 365']/span" });

// ai-studio-step-id: pwojfoq000
await leapwork.step("Click the \"Deliver to India\" location selector in the navigation bar", async () => {
    // Click span
    await page.getByLabel('Primary').getByRole('button', { name: 'Deliver to India' }).click();
}, { action: "click", relativeXpath: "//*[@id=\"glow-ingress-line2\"]" });

// ai-studio-step-id: pwjo3f3000
await leapwork.step(`Fill the US zip code field with "${lw__orEnterAUsZipCode}" in the delivery location dialog`, async () => {
    // Fill textbox "or enter a US zip code"
    await page.getByRole('textbox', { name: 'or enter a US zip code' }).fill(String(lw__orEnterAUsZipCode));
}, { action: "input", relativeXpath: "//*[@id=\"GLUXZipUpdateInput\"]" });

// ai-studio-step-id: pw14ft4kq0
await leapwork.step("Click the Apply button to update delivery location to ZIP code 10001", async () => {
    // Click button "Apply"
    await page.getByRole('button', { name: 'Apply' }).click();
}, { action: "click", relativeXpath: "//*[@id=\"GLUXZipUpdate\"]/span/input" });

// ai-studio-step-id: pw1pl975l0
await leapwork.step("Click the Continue button in the delivery location confirmation dialog", async () => {
    // Click button "Continue"
    await page.getByRole('button', { name: 'Continue' }).click();
}, { action: "click", relativeXpath: "//*[@id=\"GLUXConfirmClose\"]" });

// ai-studio-step-id: pw1xmd64u0
await leapwork.step("Click the \"FREE delivery Thursday, December 3\" delivery option on the HP laptop product page", async () => {
    // Click div
    await page.getByRole('button', { name: 'Regular Price $1,099.00 FREE' }).click();
}, { action: "click", relativeXpath: "//*[@id=\"mir-layout-DELIVERY_BLOCK-slot-PRIMARY_DELIVERY_MESSAGE_MEDIUM\"]" });

// ai-studio-step-id: pwth9mzf00
await leapwork.step("Click the Add to cart button on the HP 15.6\" Laptop product page", async () => {
    // Click button "Add to cart"
    await page.getByRole('button', { name: 'Add to cart' }).click();
}, { action: "click", relativeXpath: "//*[@id=\"add-to-cart-button\"]" });

// ai-studio-step-id: pwbb1nt000
await leapwork.step("Click the \"No thanks\" button to decline the coverage offer on the HP laptop product page", async () => {
    // Click button "No thanks"
    await page.getByRole('button', { name: 'No thanks' }).click();
}, { action: "click", relativeXpath: "//*[@id=\"attachSiNoCoverage\"]/span/input" });
