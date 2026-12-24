import { Builder, Browser, WebDriver, By, until } from "selenium-webdriver";
import { beforeAll, afterAll, test, expect } from "@jest/globals";
import { Select } from 'selenium-webdriver/lib/select';

let driver: WebDriver;

beforeAll(async ()=> {
    driver = await new Builder(). forBrowser(Browser.CHROME).build();
}, 30000);

afterAll(async ()=> {
    await driver.quit();
}, 30000);


test('Sorting products from Z to A', async () => {
    await driver.get('https://www.saucedemo.com/');
    await driver.findElement(By.id('user-name')).sendKeys('standard_user');
    await driver.findElement(By.id('password')).sendKeys('secret_sauce');
    await driver.findElement(By.id('login-button')).click();
    
    await driver.wait(until.urlContains('/inventory.html'), 5000);
    const title = await driver.wait(until.elementLocated(By.css('[data-test="title"]')), 5000).getText();
    expect(title).toBe("Products");

    const selectElement = await driver.findElement(By.className('product_sort_container'));
    const select = new Select(selectElement);
    await select.selectByValue('za');
    
    const firstProduct = await driver.wait(until.elementLocated(By.css('[data-test="inventory-item-name"]')), 5000).getText();
    expect(firstProduct).toBe("Test.allTheThings() T-Shirt (Red)");
});


test('Add two items to the cart', async () => {
    await driver.get('https://www.saucedemo.com/');
    await driver.findElement(By.id('user-name')).sendKeys('standard_user');
    await driver.findElement(By.id('password')).sendKeys('secret_sauce');
    await driver.findElement(By.id('login-button')).click();
    
    await driver.wait(until.urlContains('/inventory.html'), 5000);

    await driver.findElement(By.css('[data-test="add-to-cart-sauce-labs-backpack"]')).click();
    await driver.findElement(By.css('[data-test="add-to-cart-sauce-labs-bike-light"]')).click();
    await driver.findElement(By.css('[data-test="shopping-cart-link"]')).click();

    await driver.wait(until.urlContains('/cart.html'), 5000);
    const itemsListLength = (await driver.wait(until.elementsLocated(By.css('[data-test="inventory-item"]')), 5000)).length;
    
    expect(itemsListLength).toBe(2);
    await driver.findElement(By.css('[data-test="remove-sauce-labs-backpack"]')).click();
    await driver.findElement(By.css('[data-test="remove-sauce-labs-bike-light"]')).click();
});

test('Remove an item from the cart', async () => {
    await driver.get('https://www.saucedemo.com/');
    await driver.findElement(By.id('user-name')).sendKeys('standard_user');
    await driver.findElement(By.id('password')).sendKeys('secret_sauce');
    await driver.findElement(By.id('login-button')).click();
    
    await driver.wait(until.urlContains('/inventory.html'), 5000);

    await driver.findElement(By.css('[data-test="add-to-cart-sauce-labs-backpack"]')).click();
    await driver.findElement(By.css('[data-test="add-to-cart-sauce-labs-bike-light"]')).click();
    await driver.findElement(By.css('[data-test="shopping-cart-link"]')).click();

    await driver.wait(until.urlContains('/cart.html'), 5000);
    const itemsListLength = (await driver.wait(until.elementsLocated(By.css('[data-test="inventory-item"]')), 5000)).length;
    
    expect(itemsListLength).toBe(2);

    await driver.findElement(By.css('[data-test="remove-sauce-labs-backpack"]')).click();
    const finalItemsListLength = (await driver.wait(until.elementsLocated(By.css('[data-test="inventory-item"]')), 5000)).length;

    expect(finalItemsListLength).toBe(1);

    await driver.findElement(By.css('[data-test="remove-sauce-labs-bike-light"]')).click();
});
