import { leapwork } from "./leapwork";

leapwork.variables.set("searchAmazon", "laptop", leapwork.storage.LOCAL);
const lw__searchAmazon = leapwork.variables.get("searchAmazon", leapwork.storage.LOCAL) as string;
//fsdfdsffadffdsfgfdfdffdsffdfd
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

// ai-studio-step-id: pwboshjy00
await leapwork.step(`Fill the Search Amazon field with "${lw__searchAmazon}"`, async () => {
    // Fill searchbox "Search Amazon"
    await page.getByRole('searchbox', { name: 'Search Amazon' }).fill(String(lw__searchAmazon));
}, { action: "input", relativeXpath: "//*[@id=\"twotabsearchtextbox\"]" });

// ai-studio-step-id: pwrh51up00
await leapwork.step("Click the Dismiss button on the Amazon homepage", async () => {
    // Click button "Submit"
    await page.getByRole('button', { name: 'Submit' }).first().click();
}, { action: "click", relativeXpath: ".//div[2]/div/div[3]/span[1]/span/input" });

// ai-studio-step-id: pw15riqn60
await leapwork.step("Click the Go search button on Amazon", async () => {
    // Click button "Go"
    await page.getByRole('button', { name: 'Go', exact: true }).click();
}, { action: "click", relativeXpath: "//*[@id=\"nav-search-submit-button\"]" });

// ai-studio-step-id: pw2n1oh000
await leapwork.step("Set \"I am human\" checkbox", async () => {
    // Check checkbox "I am human"
    await page.getByRole('checkbox', { name: 'I am human' }).check();
}, { action: "click", relativeXpath: "//*[@id=\"continueCheck\"]" });

// ai-studio-step-id: pwpksbfe00
await leapwork.step("Click the Continue shopping button on the Amazon checkpoint verification page", async () => {
    // Click button "Continue shopping"
    await page.getByRole('button', { name: 'Continue shopping' }).click();
}, { action: "click", relativeXpath: "//*[@id=\"continueButton\"]/span/button" });

// ai-studio-step-id: pwnj0urv00
await leapwork.step("Click the HP 15.6\" Laptop, Intel N150, 128GB + 1TB Cloud Storage product link in search results", async () => {
    // Click span
    await page.getByRole('link', { name: 'HP 15.6" Laptop, Intel N150,' }).click();
}, { action: "click", relativeXpath: ".//div/div/div[1]/a/h2[@aria-label='HP 15.6\" Laptop, Intel N150, 128GB + 1TB Cloud Storage, 1 Year Office 365']/span" });

// ai-studio-step-id: pww03mla00
await leapwork.step("Click the \"Deliver to India\" location selector on the HP laptop product page", async () => {
    // Click span
    await page.getByLabel('Deliver to India').click();
}, { action: "click", relativeXpath: "//*[@id=\"contextualIngressPtLabel_deliveryShortLine\"]/span[1]" });

// ai-studio-step-id: pw1ud2s9l0
await leapwork.step(`Fill the US zip code field with "${lw__orEnterAUsZipCode}" in the delivery location dialog`, async () => {
    // Fill textbox "or enter a US zip code"
    await page.getByRole('textbox', { name: 'or enter a US zip code' }).fill(String(lw__orEnterAUsZipCode));
}, { action: "input", relativeXpath: "//*[@id=\"GLUXZipUpdateInput\"]" });

// ai-studio-step-id: pwa9f91w00
await leapwork.step("Click the Apply button to update delivery location to ZIP code 10001", async () => {
    // Click button "Apply"
    await page.getByRole('button', { name: 'Apply' }).click();
}, { action: "click", relativeXpath: "//*[@id=\"GLUXZipUpdate\"]/span/input" });

// ai-studio-step-id: pw1sps9kv0
await leapwork.step("Click the Continue button in the delivery location popup", async () => {
    // Click button "Continue"
    await page.getByRole('button', { name: 'Continue' }).click();
}, { action: "click", relativeXpath: "//*[@id=\"GLUXConfirmClose\"]" });

// ai-studio-step-id: pwdpzluv00
await leapwork.step("Click the HP 15.6\" Laptop product image to open the immersive view", async () => {
    // Click div
    await page.getByRole('button', { name: 'HP 15.6&#34; Laptop, Intel' }).click();
}, { action: "click", relativeXpath: "//*[@id=\"magnifierLens\"]" });

// ai-studio-step-id: pwwlbs3i00
await leapwork.step("Click the Close button on the product image popover", async () => {
    // Click i
    await page.getByRole('button', { name: 'Close' }).click();
}, { action: "click", relativeXpath: "//*[@id=\"a-popover-6\"]/div/div[1]/button[@aria-label=\"Close\"]/i" });

// ai-studio-step-id: pw1jr1sn70
await leapwork.step("Click the \"FREE delivery Thursday, December 3\" delivery option on the HP laptop product page", async () => {
    // Click div
    await page.getByRole('button', { name: 'Regular Price $1,099.00 FREE' }).click();
}, { action: "click", relativeXpath: "//*[@id=\"mir-layout-DELIVERY_BLOCK-slot-PRIMARY_DELIVERY_MESSAGE_MEDIUM\"]" });

// ai-studio-step-id: pw1wt33x60
await leapwork.step("Click the Add to cart button on the HP 15.6\" Laptop product page", async () => {
    // Click button "Add to cart"
    await page.getByRole('button', { name: 'Add to cart' }).click();
}, { action: "click", relativeXpath: "//*[@id=\"add-to-cart-button\"]" });
