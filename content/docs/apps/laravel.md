---
title: "Laravel"
description: "Protect Laravel apps with HostWall: block .env files, Ignition and Debugbar, logs and vendor, and rate-limit login and password reset."
source: "docs/apps.md"
---
**Blocked:** `.env` files (and copies such as `.env.backup`), the Ignition error page's endpoints (`/_ignition/`, behind several remote-code-execution attacks), Debugbar (`/_debugbar/`), `storage/logs` and `storage/framework`, `vendor/`, `artisan`, `composer.json`, `phpunit.xml` and `server.php`.

Files you publish with `php artisan storage:link` (under `/storage/`) are still served.

**Login limits:** `/login` 10 a minute and `/forgot-password` 5 a minute, the paths used by Breeze, Jetstream and Fortify.

**Setup tip:** trust HostWall in Laravel's `TrustProxies` middleware (in Laravel 11 and later, `->withMiddleware(fn ($m) => $m->trustProxies(at: '127.0.0.1'))` in `bootstrap/app.php`), so `request()->ip()` and HTTPS URLs are right.

