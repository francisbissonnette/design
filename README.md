# Carbon-inspired React Design System

This repository contains a React-first design system inspired by IBM's Carbon Design System. It includes
foundational tokens, core UI primitives, theming utilities, and a Storybook workspace for documentation
and visual review.

## Getting started

```bash
npm install
npm run storybook
```

## Available scripts

- `npm run storybook` – start Storybook locally on port 6006.
- `npm run storybook:build` – generate the static Storybook site.
- `npm run build` – bundle the component library with `tsup`.

## Project structure

```
src/
  components/
    Button/
    Card/
    Grid/
    Tag/
    TextInput/
    ThemeProvider/
  tokens/
  styles/
.storybook/
```

## Theming

The `ThemeProvider` component exposes Carbon's white, gray 10, gray 90, and gray 100 themes through CSS
custom properties. Wrap parts of your application with `ThemeProvider` or set `applyToBody` to decorate
the entire document.

## Design tokens

The foundational color, spacing, and typography tokens mirror IBM Carbon defaults while remaining
lightweight and framework-agnostic. They are consumed by components and available for downstream
products.
