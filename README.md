# Angular Material Datetime Picker (Clearvox fork)

Fork of [h2qutc/angular-material-components](https://github.com/h2qutc/angular-material-components), reduced to the datetime picker that the Clearvox frontend uses. The colour picker, file input, moment adapter and demo app are gone.

| Version | Angular / Material |
|---------|--------------------|
| 21.0.0 (branch `angular-21`) | 21.2 |
| 9.1.15 (tag `v9.1.15`) | 15, 16, 18 |

## Install

The package is installed from git, with the built library committed in `dist/`:

```
"@angular-material-components/datetime-picker": "git+ssh://github.com/clearvox/angular-material-components.git#<commit>"
```

Use the full commit hash, so that every install gets the same build.

Point `paths` in the `tsconfig.json` of the app to the library:

```
"@angular-material-components/datetime-picker": [
  "node_modules/@angular-material-components/datetime-picker/dist/@angular-material-components/datetime-picker"
]
```

The styles are structural only: the app provides the colours. Material 21 opens overlays as native popovers by default; provide `OVERLAY_DEFAULT_CONFIG` with `usePopover: false` to keep them in the overlay container.

## Build

```
npm ci
npm run build
```

Commit the changed `dist/` with the sources.
