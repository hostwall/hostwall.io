---
title: "Protecting your app"
description: "Rules made for WordPress, Magento, Drupal, Joomla, PrestaShop, OpenCart, Laravel and Nextcloud: sensitive files blocked, admin editors kept working, login forms rate-limited."
source: "docs/apps.md"
---
HostWall's general rules (the OWASP Core Rule Set) protect any website or API. If your site runs a well-known application, tell HostWall which one, and it adds rules made for that app:

- **Sensitive files are blocked**: settings files with database passwords, logs, backups, install folders, and PHP scripts in upload folders, a common way in after a bad upload.
- **Admin editors keep working**: rich-text fields in the app's admin (post content, product descriptions, page builders) carry HTML that looks like cross-site scripting to general rules. For signed-in admins on the editor pages, those fields skip the HTML checks; every other field and page is still checked.
- **Login forms get a rate limit**: a limit per IP address on the app's login, sign-up and password-reset forms, to slow down password guessing.

| App | `app` value |
| --- | --- |
| WordPress and WooCommerce | `wordpress` |
| Magento 2 and Adobe Commerce | `magento` |
| Drupal | `drupal` |
| Joomla | `joomla` |
| PrestaShop | `prestashop` |
| OpenCart | `opencart` |
| Laravel | `laravel` |
| Nextcloud | `nextcloud` |

## Turning it on

In the dashboard, choose the app under **What runs there** on the site page. When you add a site and run the **Connection check**, HostWall looks at your app's home page and selects the app for you if it recognises it.

In the config file:

```yaml
sites:
  - domain: shop.example.com
    upstream: localhost:8080
    app: magento
```

Your app isn't listed? Leave `app` out. The general rules still protect the site, and you can add [path rate limits](/docs/v1/configuration/#sites) for its login page yourself.

Is the app already running on this server behind nginx or Apache? [Protect a site that already runs on this server](/docs/v1/same-server/) walks through moving the web server to a local port, HTTPS settings and real visitor addresses.

## How the rules behave

- In **monitor mode** the app rules only record what they would block, like every other rule. Blocked requests show on the Attacks page as **Sensitive file access** or **User enumeration**.
- If a rule blocks something you need, choose **Allow this** on the event, as for any other rule (see [Handling false alarms](/docs/v1/false-positives/)).
- Login limits count `POST` requests only, so visitors can always load the login page. They're per IP address and per minute. A visitor over the limit gets "Too many requests" until the next minute. To change a limit, add your own [path rate limit](/docs/v1/configuration/#sites) for the same path: yours replaces the built-in one.
- The admin exceptions need the app's admin session cookie and an admin page. The app still checks that the session is real and that the user may post HTML; HostWall only stops treating that HTML as an attack.
- The rules assume the app is installed at the root of the domain (`/`), not in a subfolder such as `/shop/`. Most WordPress rules also work in a subfolder.

## Telling us about a problem

If an app rule blocks something your app needs, or misses a file that should be private, please [open an issue](https://github.com/hostwall/hostwall/issues) with the app, its version and the request (remove any private data). Every rule is covered by tests in `internal/waf/apps_test.go`, and each report becomes a new test case.

