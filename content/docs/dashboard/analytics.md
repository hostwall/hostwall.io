---
title: "Analytics"
description: "Traffic analytics and insights in the HostWall dashboard: visitors, countries on a world map, live requests, status codes, browsers and bots, and one-click fixes."
source: "docs/dashboard.md"
---
The Analytics page shows who visits your sites, from where, and what needs your attention. It's built from the [request log](/docs/v1/configuration/#request-log), so it covers the last `request_log_days` (3 days by default). Choose a site and a time range at the top.

- **Insights** (see below).
- **Key numbers:** requests, visitors (distinct address and browser pairs), unique IP addresses and countries, the share blocked, 4xx and 5xx responses, average response time and data served.
- **Live requests:** requests per second over the last minute, updated every 2 seconds. Blocked requests are the red line.
- **Status codes** your sites answered. Click one to see those requests.
- **Where visitors come from:** a world map of requests or blocked requests per country, with the top 10 listed. Click a country to see its requests. Requests from local and private addresses (127.0.0.1, 10.x, 192.168.x) have no country and aren't on the map; if every request came from one, the map says so. Behind a load balancer or CDN, add it to `server.trusted_proxies` so HostWall sees the visitor's real address (see [Trusted proxies](/docs/v1/configuration/#trusted-proxies)).
- **Browsers and bots:** browsers, search engine bots, scripts (such as curl) and security scanners, recognised from the user agent.
- **Most requested paths** (blocked requests left out), **Referrers** (other sites that send you visitors) and **Sites**.

## Insights

Insights are short findings in plain language, each with a button to act on. They appear at the top of Analytics and Overview. HostWall looks for:

- one address behind many attacks (**Block this IP**);
- most attacks coming from a country you get little real traffic from (**Block country**);
- sites in monitor mode that would have blocked attacks;
- attacks rising or falling sharply compared with the period before;
- many server errors (5xx) or client errors (4xx) from your app;
- security scanners, and a large share of bot traffic;
- slow responses;
- the request log or geolocation being off.

When nothing needs attention, Insights says so.

