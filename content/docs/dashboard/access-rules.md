---
title: "Access rules"
description: "Block IP addresses, ranges and countries, or always allow trusted addresses, per site or for all sites, in the HostWall dashboard."
source: "docs/dashboard.md"
---
The Access rules page blocks or checks visitors, or always lets trusted ones through. Click **Add rule**, choose what it matches and what happens (**Block**, **Check visitors** or **Always allow**), or use **Block this IP** on an attack or a request. A rule can match:

- **IP address or range:** a single IPv4 or IPv6 address, or a range in CIDR form such as `203.0.113.0/24`. Ranges can't be wider than /8 for IPv4 or /16 for IPv6.
- **Country:** every visitor whose address is in the country. Search engines crawling from there are blocked too, so block only countries you don't serve. Needs [geolocation](/docs/v1/configuration/#geolocation).
- **Network (ASN):** every address of a network, by its number such as `AS64500`. Handy for a hosting provider that bots keep coming from. Needs the [network database](/docs/v1/configuration/#networks-asn), which is downloaded when you add the first network rule.
- **Hostname:** visitors whose address has this reverse DNS name, or a name under it (`crawler.example.com` also covers `a.crawler.example.com`). The name must point back to the address, so it can't be faked. Each address is looked up once a day.
- **User agent:** requests whose User-Agent contains the text, in any case, such as `sqlmap`. At least 3 characters.
- **URL path:** the path and everything below it, in any case: `/wp-admin` covers `/wp-admin/setup.php` but not `/wp-admin-old`.

What happens:

- **Block:** matching requests get the [block page](/docs/v1/dashboard/settings/#block-page) with status 403, and appear on the Attacks page as **IP on block list**, **Country on block list**, **Network on block list**, **Hostname on block list**, **User agent on block list** or **URL on block list**.
- **Check visitors:** matching visitors get a short browser check before they reach the site, and aren't asked again for a while. People pass without doing anything; most bots and scripts don't. Use it for a country you rarely see real visitors from, a hosting network bots come from, or a login page bots hammer. See [Visitor checks](/docs/v1/configuration/#visitor-checks).
- **Always allow:** matching requests skip every other rule and attack inspection. Only addresses and hostnames can be always allowed, because anyone can send any user agent or ask for any path. Use it only for visitors you trust, such as your office or an uptime monitor.

Every rule also has:

- **Applies to:** one site, or all sites.
- **Expires:** never, or after 1 hour to 90 days. Expired rules stop applying at once, stay listed (dimmed) for a day, then are deleted.

"Always allow" wins over "block", which wins over "check", so an allowed address gets in even from a blocked country or network. Cheap checks run first: addresses, paths, user agents, countries, networks, then hostnames, which need a DNS lookup only when a hostname rule exists. A site in monitor mode only records what would be blocked and lets it through; a site that is off ignores access rules. The dashboard itself is never blocked, but if a rule covers your own address you are warned, because you may be locked out of your sites.

Rules are stored in the database, included in [backups](/docs/v1/backups/), and apply within a couple of seconds.

