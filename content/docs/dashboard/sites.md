---
title: "Sites"
description: "Add and edit protected sites in the HostWall dashboard, switch between off, monitor and block, and change config-file sites."
source: "docs/dashboard.md"
---
The Sites page lists every protected site with its domain and aliases, its upstream, its mode, its HTTPS certificate state and its traffic over the last 24 hours (requests, blocked, would block).

- **Add site:** domain, app address, a connection check (DNS and app reachability) and the protection mode. **Advanced settings** has HTTPS, security headers, the paranoia level and what to do if inspection fails. See [Add a site](/docs/v1/add-a-site/).
- **Off / Monitor / Block switch:** changes the site's mode immediately, on every site. **Monitor** logs attacks without blocking them; **Off** stops inspection (it asks you to confirm). See [Monitor vs block mode](/docs/v1/monitor-mode/).
- **Edit:** change the upstream, aliases or advanced settings: HTTPS, security headers, paranoia level, what to do if inspection fails, **paths to skip**, **log every request**, **inspect static files** and **compress responses**. See the [site options](/docs/v1/configuration/#sites). A site's domain can't be changed; add a new site instead.
- **Sites from the config file** can be edited too, except their domain, aliases, app address and HTTPS, which stay in the file. Your changes are layered on top of the file and the card shows **Changed here**; the reset button goes back to the file's settings. See [File sites and dashboard sites](/docs/v1/configuration/#file-sites-and-dashboard-sites).
- **Delete:** removes a dashboard site. HostWall stops answering for its hostnames. Sites from the config file are removed by deleting them from the file.

A status badge flags problems such as an HTTPS certificate error, or inspection being off.

