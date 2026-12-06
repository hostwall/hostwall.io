---
title: "Activity"
description: "The HostWall activity log: sign-ins, account changes and every change to sites, rules and settings, with who made it."
source: "docs/dashboard.md"
---
The Activity page is the audit log: who changed what, and when, grouped by day. It records:

- sign-ins, failed sign-ins and sign-outs, password changes, and turning two-factor sign-in on or off
- sites added, changed (with what changed, for example `mode block → monitor`), reset to the config file or deleted
- exceptions and access rules added or deleted
- changes to the request log, visitor check and block page settings, and turning under attack mode on or off
- floods that flood protection detected, shown as **HostWall**
- changes made with the `hostwall` command (`site add`, `site mode`, `site remove`, `admin reset`), shown as **Command line**

Each entry shows the user and their IP address. Filter by kind (**Sign-ins**, **Sites**, **Access**, **Exceptions**, **Settings**, **Account**) or search by site, IP, user or details. Entries are kept for 365 days.

