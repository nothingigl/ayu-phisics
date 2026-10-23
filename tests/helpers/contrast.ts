export async function contrastFailures(page: import("@playwright/test").Page) {
  return page.evaluate(() => {
    const rgba = (v: string): number[] => {
      const m = v.match(/[\d.]+/g)?.map(Number) || [0, 0, 0, 1];
      return [m[0], m[1], m[2], m[3] ?? 1];
    };
    const over = (a: number[], b: number[]) => a.slice(0, 3).map((v, i) => v * a[3] + b[i] * (1 - a[3])).concat(1);
    const luminance = (v: number[]) => v.slice(0, 3).map(n => { const c = n / 255; return c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4; }).reduce((a, n, i) => a + n * [.2126, .7152, .0722][i], 0);
    const failures: string[] = [];
    for (const el of document.querySelectorAll<HTMLElement>("body *")) {
      if (!(el instanceof HTMLElement) || el.closest(".sr-only, [disabled], script, style, option") || !el.checkVisibility()) continue;
      const text = Array.from(el.childNodes).filter(n => n.nodeType === Node.TEXT_NODE).map(n => n.textContent).join("").trim();
      if (!text) continue;
      const style = getComputedStyle(el), chain: HTMLElement[] = [];
      for (let parent: HTMLElement | null = el; parent; parent = parent.parentElement) chain.unshift(parent);
      let bg = [255, 255, 255, 1];
      for (const parent of chain) bg = over(rgba(getComputedStyle(parent).backgroundColor), bg);
      const fg = over(rgba(style.color), bg), a = luminance(fg), b = luminance(bg);
      const ratio = (Math.max(a, b) + .05) / (Math.min(a, b) + .05);
      const large = parseFloat(style.fontSize) >= 24 || (parseFloat(style.fontSize) >= 18.66 && Number(style.fontWeight) >= 700);
      if (ratio < (large ? 3 : 4.5)) failures.push(`${el.className}: ${text.slice(0, 45)} (${ratio.toFixed(2)})`);
    }
    return failures;
  });
}
