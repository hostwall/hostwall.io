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

## Ready-made rules

The top of the Access rules page lists **ready-made rules**: common protections made of the same kinds of rule, each turned on and off with one switch. **Applies to** sets all sites or one site. Click a rule's count (for example *36 user agents*) to see everything it matches. The lists come with HostWall and are updated with new releases; only whether a rule is on, and where, is stored. Your own **Always allow** rules still win over them.

| Ready-made rule | Matches | What happens |
|---|---|---|
| **Vulnerability scanners** | User agents of attack and scanning tools that say who they are (sqlmap, Nikto, Nuclei, WPScan, directory brute-forcers) and internet-wide scanners | Block |
| **Scripts and HTTP libraries** | User agents of command-line tools, HTTP libraries and headless browsers (curl, wget, python-requests, Go, Java, headless Chrome) | Check visitors |
| **Secret and backup files** | Paths such as `/.git`, `/.env`, `/.aws`, `/.ssh`, `/.htpasswd`, `/backup.sql` and `/backup.zip` | Block |
| **Admin tools and exploit probes** | Paths bots try on every site, such as `/phpmyadmin`, `/adminer.php`, `/server-status`, `/cgi-bin`, `/vendor/phpunit`, `/actuator` and router exploits | Block |
| **Cloud and hosting networks** | Networks of large cloud and hosting providers (AWS, Azure, Google Cloud, DigitalOcean, OVH, Hetzner and others) | Check visitors |
| **Known attackers** | Addresses on the Spamhaus DROP list and blocklist.de (reported for attacking servers in the last 48 hours), downloaded and kept up to date | Block |
| **Tor exit nodes** | Addresses Tor traffic leaves from, from the Tor Project's list | Check visitors |
| **DNS blocklists** | Addresses listed on Spamhaus ZEN or DroneBL, looked up in DNS in the background | Check visitors |

Things to know before turning one on:

- **Scripts and HTTP libraries** stops anything that isn't a browser, so don't use it for an API, a site that receives webhooks, or a site your own scripts call. Choose the sites it applies to instead.
- **Admin tools and exploit probes** blocks `/phpmyadmin`, `/adminer` and `/actuator`. If you run one of them behind HostWall, leave it off or always allow your own address.
- **Cloud and hosting networks** also checks uptime monitors, payment webhooks and other services that run in those networks; always allow their addresses. Verified search engines aren't affected. It needs the [network database](/docs/v1/configuration/#networks-asn).
- **Known attackers** and **Tor exit nodes** download their lists only while they're on (from spamhaus.org, blocklist.de and torproject.org), refresh them every 6 to 12 hours and keep a copy in `<data_dir>/feeds`, so a restart without internet still works. The rule shows how many entries each list has and when it was last updated. Private and reserved addresses are never taken from a list.
- **DNS blocklists** sends each new visitor address to Spamhaus and DroneBL as a DNS query, so leave it off if that matters for your privacy policy. Answers are remembered for an hour and requests never wait for them: the first request from a new address isn't checked. Spamhaus doesn't answer through public resolvers such as 8.8.8.8 or 1.1.1.1, and its free use is limited to low-traffic sites; Spamhaus's list of home and mobile addresses (PBL) is ignored.

Requests a ready-made rule blocks show on the Attacks page like other access rule blocks, and the attack's page names the ready-made rule. Turning one on or off is recorded on the Activity page.

