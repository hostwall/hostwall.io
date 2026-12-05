---
title: "Settings and security"
description: "HostWall dashboard settings: the request log, change your password, turn on two-factor sign-in, and see system status, listeners and certificates."
source: "docs/dashboard.md"
---
The Settings page shows the system's status and your account.

- **Account:** your username and **Change password**. Changing your password signs out your other sessions. The password must be at least 10 characters.
- **Request log:** turn recording of every request on or off and choose how long it is kept (1 to 90 days). A value set here takes precedence over the config file; **Use config file** goes back to it.
- **Two-factor sign-in:** click **Turn on two-factor sign-in**, scan the QR code with an authenticator app (or type the setup key), and enter the 6-digit code. Once it's on, every sign-in asks for a code. Turning it off needs your password and a current code.
- **System:** version, uptime, memory use, database size, when the configuration last changed, and any error from the last change.
- **Listeners:** the HTTP, HTTPS, dashboard and metrics addresses, defaults for new sites, and trusted proxies.
- **Certificates:** every HTTPS certificate with its issuer, expiry date and state.

## Keeping the dashboard safe

- Keep it on `127.0.0.1` and use an SSH tunnel. That's the default.
- Turn on two-factor sign-in.
- If you must expose it, allow only your own IP in the firewall. See [Dashboard access](/docs/v1/configuration/#dashboard-access).
- After 5 failed sign-ins within 15 minutes from one IP address, sign-in from that address is blocked for 15 minutes. Each account also has a much higher limit (100 failures in 15 minutes) that slows down guessing spread over many addresses, without letting one attacker lock you out.
- Lost your password or phone? Run `sudo hostwall admin reset` on the server. See [First sign-in](/docs/v1/first-sign-in/#lost-your-password-or-phone).

