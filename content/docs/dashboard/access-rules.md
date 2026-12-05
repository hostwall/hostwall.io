---
title: "Access rules"
description: "Block IP addresses, ranges and countries, or always allow trusted addresses, per site or for all sites, in the HostWall dashboard."
source: "docs/dashboard.md"
---
The Access rules page blocks IP addresses, ranges and countries, or always lets trusted addresses through. Click **Add rule**, or use **Block this IP** on an attack or a request.

- **Block:** requests from the address get the [block page](/docs/v1/dashboard/settings/#block-page) with status 403, and appear on the Attacks page as **IP on block list**.
- **Always allow:** requests from the address skip attack inspection. Use it only for addresses you trust, such as your office or an uptime monitor.
- **Block country:** every visitor whose address is in the country gets the block page, and the request appears on the Attacks page as **Country on block list**. Search engines crawling from there are blocked too, so use it for countries you don't serve. Country rules need [geolocation](/docs/v1/configuration/#geolocation).
- **Address or range:** a single IPv4 or IPv6 address, or a range in CIDR form such as `203.0.113.0/24`. Ranges can't be wider than /8 for IPv4 or /16 for IPv6.
- **Applies to:** one site, or all sites.
- **Expires:** never, or after 1 hour to 90 days. Expired rules stop applying at once, stay listed (dimmed) for a day, then are deleted.

Address rules are checked before country rules, and "always allow" wins over "block", so an allowed address gets in even from a blocked country. A site in monitor mode only records requests from blocked addresses and lets them through; a site that is off ignores access rules. The dashboard itself is never blocked, but if a rule covers your own address you are warned, because you may be locked out of your sites.

Rules are stored in the database, included in [backups](/docs/v1/backups/), and apply within a couple of seconds.

