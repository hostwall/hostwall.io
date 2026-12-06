---
title: "Joomla"
description: "Protect Joomla with HostWall: block configuration.php, install and log folders, and keep the article editor working."
source: "docs/apps.md"
---
**Blocked:** `configuration.php` and copies of it, the `installation`, `logs`, `tmp` and `cli` folders, `administrator/logs` and `administrator/manifests` (which reveal your version), and PHP files under `images/`.

**Editors that keep working** for signed-in administrators: article text, descriptions and Custom module content in the administrator area.

**Login limits:** none built in. Joomla's login form is reached through `index.php` with query parameters, which path limits can't tell apart. Put a [password gate](/docs/v1/configuration/#password-gate) on `/administrator` if you want a second lock in front of it.

