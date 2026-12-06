---
title: "Nextcloud"
description: "Protect Nextcloud with HostWall: block the data and config folders and rate-limit logins, with calendar and contacts sync still working."
source: "docs/apps.md"
---
**Blocked:** the `data`, `config`, `lib`, `3rdparty`, `templates`, `build` and `tests` folders, `occ`, `console.php` and hidden files such as `.ocdata` and `.htaccess`: the same list Nextcloud's own server configuration denies. `/.well-known/` addresses for calendar and contacts sync keep working.

**Login limits:** `/login` and `/index.php/login` 10 a minute. Nextcloud's own brute-force protection keeps working on top.

**Setup tips:** in `config/config.php`, add HostWall's address to `trusted_proxies`, set `'overwriteprotocol' => 'https'`, and raise `max_body` on the site if you upload large files.

