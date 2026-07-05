# Translation handoff

The website loads its public wording from these files:

- `en.json` - English source and reference
- `ku.json` - Kurdish translation
- `ar.json` - Arabic translation

## Instructions for translators

1. Use `en.json` to understand the source wording.
2. Edit only the text on the right side of each key in `ku.json` or `ar.json`.
3. Do not rename, remove, or add keys.
4. Keep quotation marks, commas, braces, and JSON formatting valid.
5. Keep company names, ISO numbers, email addresses, telephone numbers, and technical abbreviations accurate.
6. Save the file as UTF-8 JSON.

Example:

```json
{
  "nav.home": "سەرەکی",
  "hero.contact_operations": "پەیوەندی بە بەشی ئۆپەراسیۆن"
}
```

The text before `:` is the stable key and must not be edited. Only edit the translated text after `:`.

## Validation

After receiving translated files, run:

```powershell
node .\scripts\validate-locales.mjs
```

The validator checks JSON syntax, missing keys, unexpected keys, and empty translations.
