---
title: "Settings and security"
description: "HostWall dashboard settings: the request log, change your password, turn on two-factor sign-in, and see system status, listeners and certificates."
source: "docs/dashboard.md"
---
The Settings page has four tabs. Each can be linked to directly, for example `#/settings?tab=account`.

**General**

- **System:** version, uptime, memory use, database size, when the configuration last changed, and any error from the last change.
- **Listeners:** the HTTP, HTTPS, dashboard and metrics addresses, defaults for new sites, and trusted proxies.
- **Certificates:** every HTTPS certificate with its issuer, expiry date and state.
- **Request log:** turn recording of every request on or off and choose how long it is kept (1 to 90 days). A value set here takes precedence over the config file; **Use config file** goes back to it.

**Visitor checks & bans**

- **Automatic bans:** when HostWall blocks an address by itself: after a number of attacks, or of pages not found, within a time, and for how long. See [bans](/docs/v1/configuration/#bans). A value set here takes precedence over the config file.
- **Visitor check:** the kind of check visitors get when a site checks every visitor or an access rule checks them: **Built in** (a proof-of-work puzzle the browser solves by itself, with a difficulty), **Cloudflare Turnstile** or **hCaptcha** (paste the site key and secret key), and how long a visitor who passed is trusted. The secret key is never shown again; leave it empty to keep it. A value set here takes precedence over the [config file](/docs/v1/configuration/#challenge).

**Block & error pages:** see [Block page](#block-page) and [Error pages](#error-pages) below.

**Account** (also in the account menu, top right, as **Password and two-factor**)

- **Change password:** changing your password signs out your other sessions. The password must be at least 10 characters.
- **Two-factor sign-in:** click **Turn on two-factor sign-in**, scan the QR code with an authenticator app (or type the setup key), and enter the 6-digit code. Once it's on, every sign-in asks for a code. Turning it off needs your password and a current code.
- **Sign out.**

## Block page

**Settings → Block & error pages → Block page** sets the text visitors see when a request is blocked, by an attack rule or by an access rule:

- **Title** (up to 80 characters) and **Message** (up to 600 characters).
- **Contact** (optional): an email address or an `http(s)` link, shown as "Think this is a mistake?".

Choose **All sites** or one site under **Applies to**. A site's text takes precedence over the all-sites text, field by field, and empty fields fall back to the built-in text. The preview updates as you type. **Use default text** removes the customisation. Every block page also shows a reference you can search for on the Attacks page.

## Error pages

**Settings → Block & error pages → Error pages** replaces HostWall's own pages (blocked, too many requests, website unavailable, request too large, couldn't be checked) with your own HTML, for all sites or one site. Paste the HTML or choose a file; the preview shows it in a sandbox, without scripts. `{{request_id}}` and `{{status}}` are filled in. **Use the built-in page** removes yours. Your HTML replaces the block page text. See [Error pages](/docs/v1/configuration/#error-pages) for the config file and which page wins.

## Keeping the dashboard safe

- Keep it on `127.0.0.1` and use an SSH tunnel. That's the default.
- Turn on two-factor sign-in.
- Check the [Activity](/docs/v1/dashboard/activity/) page for sign-ins you don't recognise.
- If you must expose it, allow only your own IP in the firewall. See [Dashboard access](/docs/v1/configuration/#dashboard-access).
- After 5 failed sign-ins within 15 minutes from one IP address, sign-in from that address is blocked for 15 minutes. Each account also has a much higher limit (100 failures in 15 minutes) that slows down guessing spread over many addresses, without letting one attacker lock you out.
- Lost your password or phone? Run `sudo hostwall admin reset` on the server. See [First sign-in](/docs/v1/first-sign-in/#lost-your-password-or-phone).

