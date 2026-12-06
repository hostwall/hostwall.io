---
title: "Sites"
description: "Add and edit protected sites in the HostWall dashboard, switch between off, monitor and block, and change config-file sites."
source: "docs/dashboard.md"
---
The Sites page lists every protected site in one row: its domain, the app it runs and its app address, its status, its HTTPS state, its traffic over the last 24 hours (requests, blocked, would block, and a chart) and its mode. Click a row to open the site.

- **Needs attention** at the top lists what to look at, with a fix for each: a site that only records attacks (**Switch to block**, after checking what it would have blocked), a site with inspection off (**Turn on monitoring**), an app that isn't answering, a certificate problem or a flood.
- **Search** by domain, other name, app or app address, and **filter** by All, Blocking, Monitoring, Off or Problems. The search and filter are kept in the address, so you can bookmark them.

- **Add site** opens a short form: domain, app address, what runs there, protection mode and HTTPS, with a connection check (DNS and app reachability) beside it. Everything else has safe defaults; **More settings** shows the other tabs. See [Add a site](/docs/v1/add-a-site/).
- **A site's page** has tabs, with the site's status, the connection check and **Delete site** beside them:
  - **General:** domain, other names, app address, **What runs there** (WordPress, Magento, Drupal and other apps get [rules made for them](/docs/v1/apps/); the connection check selects the app when it recognises it), the protection mode (monitor, block or off) and HTTPS (Let's Encrypt, [your own certificate](/docs/v1/https/#using-your-own-certificate) pasted or uploaded from files, or off).
  - **Firewall:** paranoia level, what to do if inspection fails, paths to skip and static file inspection.
  - **Rate limits:** a **rate limit per IP address** for the whole site, **stricter limits for paths** (add a row for each path, for example `/login`, 10 a minute, POST only), **Flood protection** (check every visitor while the site gets more than a number of requests a second, see [Flood protection](/docs/v1/configuration/#flood-protection)) and **Check every visitor**, which asks every visitor to pass a short browser check first (see [Visitor checks](/docs/v1/configuration/#visitor-checks)). While a flood is going on, the site's card and page say so, and **Stop checking** ends it early.
  - **Bots:** **AI crawlers** and **SEO crawlers** (allow or block), and **Block fake search engine bots** (see [Bots](/docs/v1/configuration/#bots)).
  - **Password:** **Ask for a password** for the whole site or some paths (a saved password shows as *Saved* and stays unless you type a new one, see [Password gate](/docs/v1/configuration/#password-gate)).
  - **Redirects & CORS:** [redirects](/docs/v1/configuration/#redirects) and [CORS](/docs/v1/configuration/#cors).
  - **Proxy:** load balancing (when there are several app addresses), the host header sent to the app, **Check that the app is up** ([health checks](/docs/v1/configuration/#health-checks-and-failover)), verifying an `https://` app's certificate, response timeout, largest upload, security headers, headers sent to your app and to visitors, compression and the request log.

  **Save changes** saves every tab at once. If a setting can't be saved, the page opens the tab it's on. A tab can be linked to directly, for example `#/sites/shop.example.com?tab=limits`.
  See the [site options](/docs/v1/configuration/#sites) for what each one does.
- **Off / Monitor / Block switch:** changes the site's mode immediately, from its row. **Monitor** logs attacks without blocking them; **Off** stops inspection (it asks you to confirm). See [Monitor vs block mode](/docs/v1/monitor-mode/).
- **Edit** opens the site's page (see above), which also shows its status and traffic for the last 24 hours and links to its attacks, requests and analytics. A site's domain can't be changed; add a new site instead.
- **Sites from the config file** can be edited too (including **What runs there**), except their domain, aliases, app address and HTTPS, which stay in the file. A file site with `tls: custom` and no `cert` file takes its certificate from here. Your changes are layered on top of the file and the row shows **Changed here**; the reset button goes back to the file's settings. See [File sites and dashboard sites](/docs/v1/configuration/#file-sites-and-dashboard-sites).
- **Delete:** removes a dashboard site. HostWall stops answering for its hostnames. Sites from the config file are removed by deleting them from the file.

The status column flags problems such as an app that isn't answering, an HTTPS certificate error, or inspection being off.

