---
title: "PrestaShop"
description: "Protect PrestaShop with HostWall: block parameters.php and private folders, keep the product editor working, and rate-limit logins."
source: "docs/apps.md"
---
**Blocked:** `app/` (including `app/config/parameters.php`), `config/settings.inc.php`, the `var`, `vendor`, `install`, `log`, `docs`, `translations` and `download` folders, and PHP files under `img/` and `upload/`.

**Editors that keep working** for signed-in admins: product, category, brand, supplier and CMS page descriptions and content, in both the new (Symfony) and legacy admin pages. Your admin folder name (`admin` followed by random characters) is recognised automatically.

**Login limits:** `/login` 10 a minute. If your shop uses language codes in addresses (`/en/login`) or a translated login address, add a path rate limit for it.

