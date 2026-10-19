[![CI](https://github.com/philipperackette/cyclotomie-visuelle/actions/workflows/ci.yml/badge.svg)](https://github.com/philipperackette/cyclotomie-visuelle/actions/workflows/ci.yml)

# Cyclotomie visuelle

Racines primitives de l'unité, polynômes cyclotomiques Φn(X) et automorphismes ζ ↦ ζᵃ.

**En ligne :** https://philipperackette.github.io/cyclotomie-visuelle/

## Vérifications automatiques

À chaque push et pull request, GitHub Actions lance ESLint et HTMLHint, puis des tests Playwright dans Chromium, sur écran d'ordinateur et de téléphone. Ils vérifient que chaque page s'ouvre sans erreur JavaScript ni défilement horizontal. Tests propres à ce site : les polynômes Φn (le produit des Φd pour d | n vaut Xⁿ − 1, pour n ≤ 40), leurs degrés, les ordres des automorphismes σₐ et l'interface.

Le site lui-même n'a aucune dépendance : `package.json` ne sert qu'à ces vérifications.

```bash
npm ci
npm run lint
npx playwright install chromium
npm test
```
