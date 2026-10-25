import { test, expect } from '@playwright/test';
import { dictionaries } from '../src/i18n';
test('moving wake, localized direction labels and pause/theme/reset at 360 and 1440', async ({ page }, info) => {
    const errors: string[] = [];
    page.on('pageerror', e => errors.push(e.message));
    page.on('console', m => { if (m.type() === 'error')
        errors.push(m.text()); });
    await page.addInitScript(() => {
        const old = CanvasRenderingContext2D.prototype.arc;
        CanvasRenderingContext2D.prototype.arc = function (x, y, r, ...rest) {
            if (r === .029) {
                this.canvas.dataset.lastWake = JSON.stringify([x, y]);
            }
            return old.call(this, x, y, r, ...rest);
        };
    });
    for (const width of [360, 1440]) {
        await page.setViewportSize({ width, height: 900 });
        for (const mode of ['shapes', 'wing']) {
            await page.goto('/#/experiment/13?mode=' + mode);
            if (mode === 'shapes')
                await page.locator('#param-shape').selectOption('1');
            else
                await page.locator('#param-angle').fill('35');
            await page.locator('.quality select').selectOption('high');
            const canvas = page.locator('canvas');
            await expect(canvas).toBeVisible();
            await page.evaluate(() => new Promise<void>(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));
            const initial = await canvas.getAttribute('data-last-wake');
            await page.locator('.transport .primary').click();
            await expect.poll(() => canvas.getAttribute('data-last-wake')).not.toBe(initial);
            await expect(page.locator('.timer')).not.toContainText('0.00');
            await page.waitForTimeout(700);
            await page.locator('.transport .primary').click();
            const paused = await canvas.getAttribute('data-last-wake');
            const time = await page.locator('.timer').innerText();
            for (const theme of ['light', 'dark']) {
                if (await page.locator('html').getAttribute('data-theme') !== theme)
                    await page.locator('.theme-toggle').click();
                await expect(canvas).toHaveAttribute('data-last-wake', paused!);
                await page.locator('.scene-panel').screenshot({ path: info.outputPath(theme + '-' + width + '-' + mode + '.png') });
            }
            for (const lang of ['kk', 'ru', 'en'] as const) {
                await page.getByRole('combobox', { name: 'Тіл / Язык / Language' }).selectOption(lang);
                await expect(page.locator('.aero-flow-note')).toHaveText(dictionaries[lang].wakeNote);
                await expect(page.locator('.timer')).toHaveText(time);
                await expect(canvas).toHaveAttribute('data-last-wake', paused!);
            }
            expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
            await page.locator('.transport button').nth(1).click();
            await expect(page.locator('.timer')).toContainText('0.00');
            await expect(canvas).toHaveAttribute('data-last-wake', initial!);
        }
    }
    expect(errors).toEqual([]);
});
