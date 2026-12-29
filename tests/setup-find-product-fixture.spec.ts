import { test, expect } from '@playwright/test';
import { ConfigReader } from '../config/ConfigReader';
import { Account } from '../config/Account';
import { productData } from '../config/TestData';
import { LoginFlow } from '../flows/LoginFlow';
import { LoginPage } from '../pages/LoginPage';
import { OverviewHomePage } from '../pages/OverviewHomePage';
import { ProductPage } from '../pages/ProductPage';

test.beforeEach(async ({ page }) => {
    await page.goto(ConfigReader.baseUrl);
});

// Fixture setup for TC-PL-03: recreate the disposable product QA-PL-FIND-01
// (removed during manual cleanup on 2026-12-21) so the saved search case has
// an approved visible fixture again. Uses the same ProductPage create flow as
// create-product.spec.ts.
test('Fixture setup: create QA-PL-FIND-01 for TC-PL-03', async ({ page }) => {
    test.setTimeout(90_000);
    const loginFlow = new LoginFlow(new LoginPage(page));
    const overviewHomePage = new OverviewHomePage(page);
    const productPage = new ProductPage(page);
    const { cost, price, stock } = productData.create;
    const fixtureName = 'QA-PL-FIND-01';

    await loginFlow.loginAs(Account.ADMIN);
    await overviewHomePage.clickMenuDanhSachHangHoa();

    await productPage.searchProduct(fixtureName);
    if (await productPage.editButton(fixtureName).isVisible().catch(() => false)) {
        return; // fixture already exists; nothing to create
    }

    await productPage.clickThemHangHoa();
    await productPage.nameInput.fill(fixtureName);
    await productPage.editPrices(cost, price);
    await productPage.stockInput.fill(stock);
    await productPage.saveInformation();

    await productPage.searchProduct(fixtureName);
    await expect(productPage.editButton(fixtureName)).toBeVisible();
});
