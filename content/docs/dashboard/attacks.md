---
title: "Attacks"
description: "Browse and filter security events in the HostWall dashboard, see why each request was blocked, and allow false positives."
source: "docs/dashboard.md"
---
The Attacks page lists security events, newest first: every request that was blocked, or would have been blocked in monitor mode.

**Filters:** site, action (**Blocked** or **Would block**), attack type, time range, and a search box for path, user agent, type or IP. Click an IP to filter by it. **Load more** fetches older events.

**Click an event** to open its details:

- **What it detected:** the attack type and a plain-language explanation of why the request was (or would be) blocked.
- **Matched rules:** each OWASP CRS rule that matched, where it matched (for example parameter `id` or header `User-Agent`), the matched value and the anomaly score.
- **Visitor:** client IP, user agent, request ID and event ID, with copy buttons and a link to all attacks from the same IP.
- **Request:** method, URL with decoded query parameters, the recorded request headers, and **Copy as cURL** to reproduce it.
- **Allow this:** create an exception if the request was legitimate. Choose **Only this field on this path** (safest), **These rules on this path**, or **These rules on the whole site** (widest). See [Handling false positives](/docs/v1/false-positives/).

