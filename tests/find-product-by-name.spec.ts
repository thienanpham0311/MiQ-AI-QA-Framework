import { test, expect } from '@playwright/test';
import { ConfigReader } from '../config/ConfigReader';
import { Account } from '../config/Account';
import { LoginFlow } from '../flows/LoginFlow';
import { LoginPage } from '../pages/LoginPage';
import { OverviewHomePage } from '../pages/OverviewHomePage';
import { ProductPage } from '../pages/ProductPage';

test.beforeEach(async ({ page }) => {
    await page.goto(ConfigReader.baseUrl);
});

// TC-PL-03: Locate a known product using its complete name.
// Preconditions: Authenticated admin on Danh sách hàng hóa with an empty search.
// An approved visible fixture has the exact name QA-PL-FIND-01.
test('TC-PL-03: Admin can find a product by exact name', async ({ page }) => {
    test.setTimeout(90_000);
    const loginFlow = new LoginFlow(new LoginPage(page));
    const overviewHomePage = new OverviewHomePage(page);
    const productPage = new ProductPage(page);
    const exactName = 'QA-PL-FIND-01';

    await loginFlow.loginAs(Account.ADMIN);
    await overviewHomePage.clickMenuDanhSachHangHoa();

    await productPage.searchProduct(exactName);
    await expect(productPage.editButton(exactName)).toBeVisible();
});
