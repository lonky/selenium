import { Builder, Browser, WebDriver, By, until, Key } from "selenium-webdriver";
import { beforeAll, afterAll, test, expect } from "@jest/globals";

let driver: WebDriver;

beforeAll(async ()=> {
    driver = await new Builder(). forBrowser(Browser.CHROME).build();
});

afterAll(async ()=> {
    await driver.quit();
});

test.skip('Successful login', async () => {
    await driver.get('https://www.saucedemo.com/');
    await driver.findElement(By.id('user-name')).sendKeys('standard_user');
    await driver.findElement(By.id('password')).sendKeys('secret_sauce');
    await driver.findElement(By.id('login-button')).click();
    
    await driver.wait(until.urlContains('/inventory.html'), 5000);
    const currentURL = await driver.getCurrentUrl();

    expect(currentURL).toContain('/inventory.html');
    const title = await driver.wait(until.elementLocated(By.css('[data-test="title"]')), 5000).getText();
    expect(title).toBe("Products");
});

test.skip('explicit wait', async ()=> {
    await driver.get('https://the-internet.herokuapp.com/dynamic_loading/1');
    await driver.findElement(By.css("#start>button")).click();
    const loader = await driver.findElement(By.id("loading"));
    await driver.wait(until.elementIsNotVisible(loader), 10000);
    const finallyText = await driver.findElement(By.id("finish")).getText();
    expect(finallyText).toBe("Hello World!");
}, 15000);

test.skip('implicit wait', async () => {
    await driver.get('https://the-internet.herokuapp.com/dynamic_loading/1');
    await driver.manage().setTimeouts({ implicit: 5000 });
    await driver.findElement(By.css("#start>button")).click();
    const finallyElement = await driver.findElement(By.id("finish"));
    await driver.wait(until.elementIsVisible(finallyElement), 10000);
    const finallyText = await finallyElement.getText();
    expect(finallyText).toBe("Hello World!");
    await driver.manage().setTimeouts({ implicit: 0 });
}, 15000);


test.skip('get cookie', async () => {
    await driver.get('https://www.selenium.dev/selsnium/web/blank.html');
    await driver.manage().addCookie({ name: 'username', value: 'student' });
    await driver.manage().addCookie({ name: 'age', value: '20' });
    const myCookie = await driver.manage().getCookie("username");
    console.log(myCookie);
    expect(myCookie.value).toBe('student');
    await driver.manage().deleteCookie('username');
    const allCookies = await driver.manage().getCookies();
    console.log(allCookies);
    const isDeleted = allCookies.every(cookie => cookie.name !== 'username');
    expect(isDeleted).toBeTruthy();
}, 10000);

test.skip('d&d', async () => {
    await driver.get('https://the-internet.herokuapp.com/drag_and_drop');
    const columnA = await driver.findElement(By.id("column-a"));
    const columnB = await driver.findElement(By.id("column-b"));
    await driver.actions().dragAndDrop(columnA, columnB).perform();
    const tagretTextA = await columnA.getText();
    const tagretTextB = await columnB.getText();
    expect(tagretTextA).toBe("B");
    expect(tagretTextB).toBe("A");
});

test.skip('hover', async () => {
    await driver.get('https://the-internet.herokuapp.com/hovers');
    const avatar = await driver.findElement(By.css(".figure"));
    await driver.actions().move({ origin: avatar }).perform();
    const caption = await avatar.findElement(By.css(".figcaption"));
    await driver.wait(until.elementIsVisible(caption), 3000);
    const captionText = await caption.getText();
    expect(captionText).toContain('user1');
}, 10000);

test.skip('hover 2', async () => {
    await driver.get('https://the-internet.herokuapp.com/hovers');
    const avatars = await driver.findElements(By.css(".figure"));
    const secondAvatar = avatars[1];
    await driver.actions().move({ origin: secondAvatar }).perform();
    const caption = await secondAvatar.findElement(By.css(".figcaption"));
    await driver.wait(until.elementIsVisible(caption), 5000);
    const captionText = await caption.getText();
    expect(captionText).toContain('user2');
}, 10000);

test.skip('iframe', async () => {
    await driver.get('https://the-internet.herokuapp.com/iframe');
    const iframe = await driver.findElement(By.id('mce_0_ifr'));
    await driver.wait(until.elementIsVisible(iframe), 5000);
    await driver.switchTo().frame(iframe);
    const editor = await driver.findElement(By.id('tinymce'));
    await driver.wait(until.elementIsVisible(editor), 5000);
    await editor.click();
    await editor.sendKeys(Key.CONTROL, "A");
    await editor.sendKeys(Key.BACK_SPACE);
    await editor.sendKeys("TEST");
    const editorText = await editor.getText();
    expect(editorText).toBe('TEST');
    await driver.switchTo().defaultContent();
    const h3 = await driver.findElement(By.css('h3'));
    const isDisplayed = await h3.isDisplayed();
    expect(isDisplayed).toBeTruthy();
}, 10000);
