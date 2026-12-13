# SIGN-411 — Warning VI/EN

Planning contract revision: [`8fd27bce7b8d4d7e9bb2e3f588dd6aeb2715fc1c`](https://github.com/signapse-group/signapse-planing/blob/8fd27bce7b8d4d7e9bb2e3f588dd6aeb2715fc1c/ui-design/references/landing/LANDING.md).

Copy authority: [SIGN-61 AC-8 and Quality & Constraints](https://signapse-group.atlassian.net/browse/SIGN-61).
The reviewed direction uses the existing shared Footer disclaimer slot in
`LandingFooter.astro`; no design attachment applies to this warning.

The shared-host browser wrapper run `SIGN-411.20261213T132452Z.LqlbPu`
passed all six focused cases. The run covered VI and EN with JavaScript on and
off, initial HTML, and 1440, 1280, 1024 and 375 px widths. The homepage
assertions check exact localized copy, rendered bounds, no horizontal overflow
and no signup CTA; existing checks retain Hero Contact, Blog locale and
dashboard destinations. The saved Footer captures show the complete warning at
1440 px and 375 px.

| Locale | Desktop | Mobile |
| --- | --- | --- |
| VI | [1440 px](warning-vi-desktop.png) | [375 px](warning-vi-mobile.png) |
| EN | [1440 px](warning-en-desktop.png) | [375 px](warning-en-mobile.png) |

These are local built-output checks and screenshots. They do not establish hosted deployment or QA/owner acceptance.
