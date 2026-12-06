---
title: "Drupal"
description: "Protect Drupal with HostWall: block settings.php and source files, keep the content editors working, and rate-limit user logins."
source: "docs/apps.md"
---
**Blocked:**

- `settings.php`, `settings.local.php`, `services.yml` and the private files folder under `sites/`.
- PHP files under `sites/*/files/`.
- `CHANGELOG.txt` and the other text files that reveal your version, plus `vendor/` and `composer.json`.
- Source and configuration files that Drupal's own `.htaccess` denies (`.module`, `.inc`, `.install`, `.theme`, `.twig`, `.yml`, `.sql`, ...). This matters when Drupal runs behind nginx, which doesn't read `.htaccess`.

**Editors that keep working** for signed-in users: body, summary and other text fields when adding or editing content, custom blocks, taxonomy terms and media, and admin configuration forms. Comment forms are still fully checked.

**Login limits:** `/user/login` 10 a minute, `/user/password` 5 a minute.

**Setup tip:** in `settings.php`, set `$settings['reverse_proxy'] = TRUE;` and `$settings['reverse_proxy_addresses']` to HostWall's address, so Drupal logs real visitor addresses.

