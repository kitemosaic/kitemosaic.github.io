# KiteMosaic website

Public website for KiteMosaic games and apps. Android source code lives separately.

## Pages

- Developer website: https://kitemosaic.github.io/
- Red Blue Tap: https://kitemosaic.github.io/redbluetap/
- Privacy policy: https://kitemosaic.github.io/redbluetap/privacy.html

GitHub Pages publishes the root of `main`. The two landing pages use local HTML, CSS, fonts and images. There is no build step. Preview from the repository root with `python -m http.server 8000`. Check the home page, game, support and privacy links at narrow and wide widths.

## Brand and game

The homepage uses the orange KiteMosaic wordmark and standalone kite. Keep the supplied artwork and its proportions together. The shared font and layout rules live in `assets/site.css`. Red Blue Tap pairs the Red and Blue illustration with a navy background. First Star provides its link preview and appears when all screenshot panels are closed on larger displays.

The shared `redbluetap/theme.js` remembers an explicit light or dark choice locally. The default uses the system preference on the home and privacy pages and the navy palette on the game page. The optional six-dot Moon demo in `redbluetap/mystery.js` keeps its state in memory. Native disclosures let visitors see the riddle answer and browse the screenshots with JavaScript disabled. The site adds no analytics or third-party requests.

The landing pages serve Latin subsets of DM Sans and Manrope. Their SIL Open Font License notices are in [dm-sans-OFL.txt](assets/fonts/dm-sans-OFL.txt) and [manrope-OFL.txt](assets/fonts/manrope-OFL.txt). The privacy page keeps its existing app theme, navigation and print styles.

The original variable font files and complete SIL Open Font License notices are bundled in `redbluetap/assets/fonts/`. Sources: [DynaPuff](https://github.com/google/fonts/tree/83c62e30d87daa70216dab6b984d00d20d96d585/ofl/dynapuff) and [Fredoka](https://github.com/google/fonts/tree/83c62e30d87daa70216dab6b984d00d20d96d585/ofl/fredoka). Fonts are served by this site, with no request to Google Fonts. The decorative sky is an original SVG adaptation of the app theme.

## Keeping the privacy policy accurate

The policy dated 24 November 2026 reflects the app implementation reports supplied by the developer: local game records and reminder timing, Google AdMob Next-Gen and UMP, no game accounts or developer gameplay backend, and an intended audience of ages 13 and over. The public privacy contact is `kitemosaic@gmail.com`.

Keep this page, the in-app privacy link, Play Data safety answers and actual release behaviour aligned. Review changes to SDKs, permissions, advertising partners, consent settings, audience treatment, backup behaviour and deletion controls before release. The current Google SDK disclosure describes its latest SDK; it is not a binary audit of the previously reported version installed in the app. The policy does not certify Google Play Families or age-related advertising compliance.

The policy distinguishes clearing cache from clearing storage, limited history deletion from a complete local reset, and deleting local records from deletion of provider-held information. Support-message retention is based on the purpose and legal needs described in the policy, not an invented fixed period.

For UK/EEA transparency, the policy identifies legitimate interests for limited local game/reminder processing and support/operational information. Those interests are providing the requested game, remembering choices, making permitted reminders useful and answering support requests. The local processing is confined to this app, is not uploaded, and is not used for advertising. The developer should maintain the necessary assessment of those interests, especially for younger players, and revisit it if the behaviour changes. Android notification permission is not treated as consent for advertising or other unrelated processing. Consent-dependent provider processing remains subject to the applicable privacy choices.

## AdMob app-ads.txt

Keep the authorised seller entry at [app-ads.txt](app-ads.txt) in the repository root so that it remains available at https://kitemosaic.github.io/app-ads.txt.

## Copyright

© 2026 KiteMosaic. All rights reserved. No open-source licence is granted for the original site content. Any third-party material retains its applicable terms.
