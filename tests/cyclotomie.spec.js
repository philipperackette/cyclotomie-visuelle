/* global cyclo, phi, orderMod */
import { test, expect } from "@playwright/test";
import { adresse, surveiller } from "./outils.js";

test.beforeEach(async ({ page }) => {
  await page.goto(adresse("index.html"));
});

test("polynômes cyclotomiques : le produit des Φd (d | n) vaut Xⁿ − 1", async ({ page }) => {
  const r = await page.evaluate(() => {
    const produit = (a, b) => {
      const c = Array(a.length + b.length - 1).fill(0);
      a.forEach((x, i) => b.forEach((y, j) => { c[i + j] += x * y; }));
      return c;
    };
    const ecarts = [];
    for (let n = 1; n <= 40; n++) {
      let p = [1];
      for (let d = 1; d <= n; d++) if (n % d === 0) p = produit(p, cyclo(d));
      const attendu = Array(n + 1).fill(0); attendu[0] = -1; attendu[n] = 1;
      if (JSON.stringify(p) !== JSON.stringify(attendu)) ecarts.push(`n=${n}`);
      if (cyclo(n).length - 1 !== phi(n)) ecarts.push(`degré de Φ${n}`);
    }
    return { ecarts, phi6: cyclo(6), phi12: cyclo(12), phi105: cyclo(105).filter((c) => c === -2).length };
  });
  expect(r.ecarts).toEqual([]);
  expect(r.phi6).toEqual([1, -1, 1]);
  expect(r.phi12).toEqual([1, 0, -1, 0, 1]);
  expect(r.phi105).toBe(2); // Φ105 est le premier à avoir un coefficient −2 (deux fois)
});

test("ordres des automorphismes σa, y compris pour n = 1", async ({ page }) => {
  const r = await page.evaluate(() => [orderMod(1, 1), orderMod(3, 7), orderMod(2, 7), orderMod(11, 12), orderMod(1, 2)]);
  expect(r).toEqual([1, 6, 3, 2, 1]);
});

test("interface : n = 12, choix de σ5, puis n = 1", async ({ page }) => {
  const suivi = surveiller(page);
  await page.locator("#n").fill("12");
  await expect(page.locator("#info")).toContainText("φ(12) = 4");
  await expect(page.locator("#poly")).toHaveText("Φ12(X) = X4 − X2 + 1");
  await expect(page.locator("#autos .card")).toHaveCount(4);
  await page.locator('#autos .card[data-a="5"]').click();
  await expect(page.locator("#currentInfo")).toBeVisible();
  await expect(page.locator("#currentInfo")).toContainText("Ordre dans le groupe : 2");
  await expect(page.locator("#circle circle")).toHaveCount(13);
  await page.click("#reset");
  await expect(page.locator("#currentInfo")).toBeHidden();

  await page.locator("#n").fill("1");
  await expect(page.locator("#autos .card")).toHaveText(["σ1ζ ↦ ζ1ordre 1"]);
  suivi.verifier();
});
