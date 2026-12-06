---
title: "OpenCart"
description: "Protect OpenCart with HostWall: block config.php, system and storage folders, and keep the product editor working."
source: "docs/apps.md"
---
**Blocked:** `config.php` and `admin/config.php`, the `system`, `storage` and `install` folders, and PHP files under `image/`.

**Editors that keep working** for signed-in admins: product, category, information and brand descriptions. A renamed admin folder is recognised if its name starts with `admin`.

**Login limits:** none built in. OpenCart's login form is reached through `index.php?route=...`, which path limits can't tell apart.

