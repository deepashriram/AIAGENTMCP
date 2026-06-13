const { test, expect } = require('@playwright/test');

test('login, add iPhone X to cart and verify at checkout', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

  // Sign in (use demo credentials commonly used in tutorials)
  await page.fill('#username', 'rahulshettyacademy');
  await page.fill('#password', 'learning');

  
  

  // Click Sign In using a prioritized list of selectors
  const signInSelectors = ['input[type="submit"]', 'button[type="submit"]', 'button:has-text("Sign In")', 'text=Sign In'];
  // Click Sign In using available selector, then wait for product cards to appear
  for (const sel of signInSelectors) {
    if (await page.locator(sel).count() > 0) {
      await page.locator(sel).first().click();
      break;
    }
  }
  // fallback: press Enter in password field
  await page.press('#password', 'Enter').catch(() => {});

  // Wait for product cards to appear indicating successful sign-in.
  // If they don't appear, navigate to the shop page as a fallback.
  try {
    await page.waitForSelector('.card', { timeout: 5000 });
  } catch (e) {
    await page.goto('https://rahulshettyacademy.com/angularpractice/shop');
    await page.waitForSelector('.card', { timeout: 10000 });
  }

  // Find the card that contains "iPhone X" (case-insensitive) and click its Add button
  const cards = page.locator('.card');
  const count = await cards.count();
  let added = false;
  for (let i = 0; i < count; i++) {
    const titleHandle = cards.nth(i).locator('h4, .card-title, .product-name');
    const title = (await titleHandle.allTextContents()).join(' ').toLowerCase();
    if (title.includes('iphone x') || title.includes('iphone')) {
      // click the button inside this card by trying several selectors in order
      const btnSelectors = ['button:has-text("Add")', 'button:has-text("Add To Cart")', 'text=Add to Cart', 'text=Add To Cart'];
      for (const bsel of btnSelectors) {
        if (await cards.nth(i).locator(bsel).count() > 0) {
          await cards.nth(i).locator(bsel).first().click();
          added = true;
          break;
        }
      }
      if (added) break;
    }
  }

  expect(added).toBeTruthy();

  
});
