# Contributing & Forking Guidelines

Thank you for your interest in **FootyMetrics**, originally created and designed by **Ikechukwu Mbaliri (`@iykrichie`)**.

## Forking & Building Derivative Works

You are welcome to fork this repository under the terms of the **Apache License 2.0** (`LICENSE`) and the mandatory **`NOTICE`** attribution file. When forking or reusing this codebase or design concept, please follow these rules:

1. **Keep Attribution Intact**: Do not delete `LICENSE`, `NOTICE`, `COPYRIGHT.md`, or source file copyright headers.
2. **Give Visible Credit**: Credit **Ikechukwu Mbaliri (`@iykrichie`)** with a link to `https://github.com/iykrichie/FootyMetrics` in your fork's `README.md` and in the footer/About page of any deployed app.
3. **Mark Your Changes**: Per Section 4(b) of Apache 2.0, note any significant modifications you make to original files.
4. **Respect Branding**: Rename your fork or derivative product so users can distinguish it from the official FootyMetrics release.

See [`COPYRIGHT.md`](./COPYRIGHT.md) for copy-pasteable attribution snippets.

## Submitting Pull Requests

1. Fork the repository and create a feature branch from `main`.
2. Ensure all fixtures remain strictly verified from official data sources (zero mocked or AI-fabricated matches) and respect the Monday–Sunday active matchweek policy.
3. Run verification checks before opening a PR:
   ```bash
   npm run lint
   npm run build
   ```
4. By submitting a pull request, you agree that your contribution is licensed under the repository's **Apache License 2.0** (Section 5).
