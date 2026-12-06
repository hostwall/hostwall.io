---
title: "WordPress and WooCommerce"
description: "Protect WordPress and WooCommerce with HostWall: block wp-config.php, PHP in uploads and user enumeration, keep the editors working, and rate-limit wp-login.php."
source: "docs/apps.md"
---
**Blocked:**

- `wp-config.php` and copies of it (`wp-config.php.bak`, `wp-config.old`, ...).
- PHP files under `/wp-content/uploads/`, including tricks like `photo.php.jpg`.
- `debug.log`, WooCommerce logs (`/wp-content/uploads/wc-logs/`) and backup folders of common backup plugins (UpdraftPlus, All-in-One WP Migration, Duplicator).
- **User enumeration**: the REST API user list (`/wp-json/wp/v2/users`) for visitors who aren't signed in, and `?author=1` lookups, which reveal user names. The block editor, and apps that use an application password, still get the list.

**Editors that keep working** for signed-in users: the classic and block editors (content and excerpt), the Customizer (including Additional CSS), and Custom HTML widgets.

**Login limits:** `/wp-login.php` 10 a minute, `/xmlrpc.php` 20 a minute.

**Setup tips:**

- HostWall sends `X-Forwarded-Proto: https` to your app. For WordPress to know it's served over HTTPS, add this to `wp-config.php`, above the "That's all, stop editing!" line:

  ```php
  if (($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https') {
      $_SERVER['HTTPS'] = 'on';
  }
  ```

- Security plugins that read the visitor's address should use `X-Real-IP` or `X-Forwarded-For`; HostWall sets both.
- If you don't use XML-RPC (the Jetpack plugin and the old mobile apps do), you can block `/xmlrpc.php` with a path [access rule](/docs/v1/dashboard/).

