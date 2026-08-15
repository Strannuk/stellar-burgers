import { expect, Page, test } from '@playwright/test';
import path from 'node:path';

const harPath = path.resolve(__dirname, 'hars/api.har');
const apiUrl = 'https://norma.education-services.ru/api';

const bunName = 'Краторная булка N-200i';
const mainName = 'Биокотлета из марсианской Магнолии';
const sauceName = 'Соус Spicy-X';
const orderNumber = '12345';

const routeApiFromHar = async (page: Page) => {
  await page.routeFromHAR(harPath, {
    url: `${apiUrl}/**`,
    notFound: 'abort'
  });
};

const openConstructorPage = async (page: Page) => {
  await routeApiFromHar(page);
  await page.goto('/');
  await expect(
    page.getByRole('heading', { name: 'Соберите бургер' })
  ).toBeVisible();
};

const ingredientCard = (page: Page, name: string) =>
  page.locator('li').filter({ hasText: name }).first();

const addIngredient = async (
  page: Page,
  name: string
) => {
  await ingredientCard(page, name)
    .getByRole('button', { name: 'Добавить' })
    .click();
};

test.describe('burger constructor page', () => {
  test('adds bun and filling ingredients to the constructor', async ({
    page
  }) => {
    await openConstructorPage(page);

    await addIngredient(page, bunName);
    await addIngredient(page, mainName);

    const constructor = page.getByTestId('burger-constructor');
    await expect(constructor.getByText(`${bunName} (верх)`)).toBeVisible();
    await expect(constructor.getByText(`${bunName} (низ)`)).toBeVisible();
    await expect(constructor.getByText(mainName)).toBeVisible();
  });

  test('opens ingredient details modal with selected ingredient data and closes it', async ({
    page
  }) => {
    await openConstructorPage(page);

    await ingredientCard(page, bunName).getByRole('link').click();

    const modal = page.getByTestId('modal');
    await expect(modal).toBeVisible();
    await expect(modal.getByText('Детали ингредиента')).toBeVisible();
    await expect(modal.getByTestId('ingredient-details')).toContainText(bunName);
    await expect(modal.getByTestId('ingredient-details')).toContainText('420');

    await page.getByTestId('modal-close').click();
    await expect(modal).toBeHidden();

    await ingredientCard(page, sauceName).getByRole('link').click();
    await expect(page.getByTestId('modal')).toBeVisible();
    await expect(page.getByTestId('modal')).toContainText(sauceName);

    await page.getByTestId('modal-overlay').click({ position: { x: 10, y: 10 } });
    await expect(page.getByTestId('modal')).toBeHidden();
  });

  test('creates an order and clears constructor ingredients', async ({
    page,
    context
  }) => {
    await context.addCookies([
      {
        name: 'accessToken',
        value: 'Bearer fake-access-token',
        url: 'http://127.0.0.1:4000'
      }
    ]);
    await page.addInitScript(() => {
      window.localStorage.setItem('refreshToken', 'fake-refresh-token');
    });

    await openConstructorPage(page);
    await addIngredient(page, bunName);
    await addIngredient(page, mainName);

    await page.getByRole('button', { name: 'Оформить заказ' }).click();

    const modal = page.getByTestId('modal');
    await expect(modal).toBeVisible();
    await expect(modal.getByText(orderNumber)).toBeVisible();
    await expect(modal.getByText('идентификатор заказа')).toBeVisible();

    const constructor = page.getByTestId('burger-constructor');
    await expect(constructor.getByText('Выберите начинку')).toBeVisible();
    await expect(constructor.getByText('Выберите булки').first()).toBeVisible();
    await expect(constructor.getByText(mainName)).toBeHidden();

    await page.getByTestId('modal-close').click();
    await expect(modal).toBeHidden();
  });
});
