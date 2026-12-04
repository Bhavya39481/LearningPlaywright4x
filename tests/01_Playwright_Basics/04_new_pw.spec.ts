import{test, expect} from '@playwright/test';

test('Verify the testing accademy works', async({page}) => {
    await page.goto('https://sdet.live');
});

