---
title: "Magento 2"
description: "Protect Magento 2 and Adobe Commerce with HostWall: block app/etc/env.php and other private folders, keep Page Builder working, and rate-limit customer logins."
source: "docs/apps.md"
---
**Blocked:**

- The `app/etc`, `var`, `vendor`, `generated`, `setup`, `update`, `bin` and `phpserver` folders. These matter when the web server's document root is the Magento root rather than `pub/`.
- `composer.json`, `composer.lock`, `auth.json`, `.user.ini`, sample server configs and `/magento_version`, which tells scanners your exact version.
- Downloadable product files and import files in `media/`, and PHP files anywhere in `media/`.

**Editors that keep working** for signed-in admins: product descriptions and short descriptions, category descriptions, CMS pages and blocks, Page Builder, email and newsletter templates, and widgets. These work with any admin URL, including a custom one.

**Login limits:** customer login (`/customer/account/loginPost`) 10 a minute; account creation and password reset 5 a minute; REST token endpoints for admins and customers (`/rest/V1/integration/.../token`) 10 a minute.

**Setup tips:**

- Set **Stores → Configuration → General → Web → Base URLs (Secure)** to your `https://` address, and keep **Offloader header** as `X-Forwarded-Proto`.
- If you use Varnish, put HostWall in front of it: visitors → HostWall → Varnish → Magento.

