import {test, expect} from '@playwright/test';

test.skip('this case will be skipped', async({page}) =>
{
    //this case will skip
});

test.only('only this case will exceute', async({page}) =>
{
    //only this case will be executed
});

test.fail('intentionaly failing this case', async({page}) =>
{
    //failing this case intentionally
    expect(90).toBe(100); //returns 90
});

test('full regression report', async () => {
  test.slow();
  console.log(test.info().timeout);   // 90000 instead of 30000
});

test('mobile layout', async ({ page, browserName }) => {
  test.fixme(browserName === 'webkit', 'Safari renders menu wrong');

  await page.goto("https://sdet.live");



});