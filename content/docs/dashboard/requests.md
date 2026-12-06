---
title: "Requests"
description: "See every request your sites received in the HostWall dashboard: live updates, filters, details and cURL replay."
source: "docs/dashboard.md"
---
The Requests page shows every request your sites received, newest first: time, status, method and path, result (**Allowed**, **Blocked**, **Would block**, **Checked** or **Error**), time taken, site and client IP.

- **Live:** new requests appear at the top every few seconds. Click **Live** to pause.
- **Filters:** site, status class (2xx to 5xx), result and method, and a search box that matches the path, user agent, request ID or an exact IP. Filters are kept in the URL, so you can bookmark or share a view.
- **Details:** click a row for the full URL, timings (total and WAF), response size, user agent, referer and request ID, a **cURL** command to replay it, **Block this IP**, **Requests from this IP**, and a link to the attack if the request was flagged.

The attack detail page links to **All requests from this IP**, to see what else a client did. Whether requests are recorded, and for how long, is set under **Settings → General → Request log** or in the [config file](/docs/v1/configuration/#request-log).

