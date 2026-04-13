# Contributing to NBlood Remake

## Branch Workflow

1. Create feature branch from `develop`: `git checkout -b feature/my-feature develop`
2. Make commits following convention: `feat(scope): description`
3. Push and create Pull Request to `develop`
4. Ensure CI passes
5. Merge after review

## Commit Convention

```
<type>(<scope>): <description>

[optional body]

[optional footer]
```

### Types
- `feat` — New feature
- `fix` — Bug fix
- `refactor` — Code restructuring
- `docs` — Documentation
- `test` — Adding/updating tests
- `chore` — Maintenance, deps
- `perf` — Performance improvement
- `style` — Code style (no logic change)

### Scopes
engine, renderer, weapons, enemies, ai, levels, hud, menu, audio, input, save, net, build

## Testing Requirements

Every feature must include:
1. **Unit tests** — Core logic coverage
2. **Integration tests** — System interaction verification
3. **Visual check** — Screenshot/recording against reference
4. **Playtest notes** — Manual verification documented in test report

## Code Style

- TypeScript strict mode enabled
- ESLint + Prettier for formatting
- No `any` types (use `unknown` and type guards)
- All public APIs documented with JSDoc
