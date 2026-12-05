---
title: "Sites"
description: "Add and edit protected sites in the HostWall dashboard, switch between off, monitor and block, and change config-file sites."
source: "docs/dashboard.md"
---
The Sites page lists every protected site with its domain and aliases, its upstream, its mode, its HTTPS certificate state and its traffic over the last 24 hours (requests, blocked, would block).

- **Add site** opens its own page, with a connection check (DNS and app reachability) beside the settings. See [Add a site](/docs/v1/add-a-site/).
  - **Where your app runs:** the app address, load balancing (when there are several), the host header sent to the app, and whether to verify an `https://` app's certificate.
  - **Protection:** mode, paranoia level and a **rate limit per IP address**.
  - **Reverse proxy:** response timeout, largest upload, headers sent to your app and to visitors, and compression.
  - **Advanced:** HTTPS, security headers, what to do if inspection fails, paths to skip, the request log and static file inspection.
  See the [site options](/docs/v1/configuration/#sites) for what each one does.
- **Off / Monitor / Block switch:** changes the site's mode immediately, on every site. **Monitor** logs attacks without blocking them; **Off** stops inspection (it asks you to confirm). See [Monitor vs block mode](/docs/v1/monitor-mode/).
- **Edit** opens the site's settings page, which also shows its status and traffic for the last 24 hours, links to its attacks, requests and analytics, and **Delete site**. Change the upstream, aliases or advanced settings: HTTPS, security headers, paranoia level, what to do if inspection fails, **paths to skip**, **log every request**, **inspect static files** and **compress responses**. See the [site options](/docs/v1/configuration/#sites). A site's domain can't be changed; add a new site instead.
- **Sites from the config file** can be edited too, except their domain, aliases, app address and HTTPS, which stay in the file. Your changes are layered on top of the file and the card shows **Changed here**; the reset button goes back to the file's settings. See [File sites and dashboard sites](/docs/v1/configuration/#file-sites-and-dashboard-sites).
- **Delete:** removes a dashboard site. HostWall stops answering for its hostnames. Sites from the config file are removed by deleting them from the file.

A status badge flags problems such as an HTTPS certificate error, or inspection being off.

