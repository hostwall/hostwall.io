---
title: "Activity"
description: "The HostWall activity log: sign-ins, account changes and every change to sites, rules and settings, with who made it."
source: "docs/dashboard.md"
---
The Activity page is the audit log: who changed what, and when, grouped by day. It records:

- sign-ins, failed sign-ins and sign-outs, password changes, and turning two-factor sign-in on or off
- sites added, changed (with what changed, for example `mode block → monitor`), reset to the config file or deleted
- exceptions and access rules added or deleted, ready-made rules turned on or off, and addresses banned automatically
- changes to the request log, visitor check and block page settings, and turning under attack mode on or off
- floods that flood protection detected and automatic bans, shown as **HostWall (automatic)**
- changes made with the `hostwall` command (`site add`, `site mode`, `site remove`, `admin reset`), shown as **Command line**

Each entry shows the user and their IP address. To find entries:

- **Kind:** **Sign-ins**, **Sites**, **Access**, **Exceptions**, **Settings** or **Account**.
- **When:** any time, today, the last 24 hours, 7, 30 or 90 days, or **Choose dates…** for a range of days (both days included, in your browser's time zone).
- **Who:** one user, **Command line** or **HostWall (automatic)**.
- **Action:** one kind of change, such as **Failed sign-in** or **Deleted site**.
- **Search:** by site, IP, user or details.

The page shows how many entries match. **Export CSV** downloads them (up to 10,000; narrow the dates for more), with the time, action, target, details, user, IP address and country. **Clear filters** shows everything again. Filters are kept in the address, so a filtered view can be bookmarked or shared, for example `#/activity?action=auth.login_failed&range=7d`. Entries are kept for 365 days.

