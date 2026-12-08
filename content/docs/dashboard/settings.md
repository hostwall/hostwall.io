---
title: "Settings and security"
description: "HostWall dashboard settings: the request log, change your password, turn on two-factor sign-in, and see system status, listeners and certificates."
source: "docs/dashboard.md"
---
The Settings page has six tabs. Each can be linked to directly, for example `#/settings?tab=account`.

**General**

- **System:** version, uptime, memory use, database size, when the configuration last changed, and any error from the last change.
- **Listeners:** the HTTP, HTTPS, dashboard and metrics addresses, defaults for new sites, and trusted proxies.
- **Certificates:** every HTTPS certificate with its issuer, expiry date and state.
- **Request log:** turn recording of every request on or off and choose how long it is kept (1 to 90 days). A value set here takes precedence over the config file; **Use config file** goes back to it.

**Visitor checks & bans**

- **Automatic bans:** when HostWall blocks an address by itself: after a number of attacks, or of pages not found, within a time, and for how long. See [bans](/docs/v1/configuration/#bans). A value set here takes precedence over the config file.
- **Visitor check:** the kind of check visitors get when a site checks every visitor or an access rule checks them: **Built in** (a proof-of-work puzzle the browser solves by itself, with a difficulty), **Cloudflare Turnstile** or **hCaptcha** (paste the site key and secret key), and how long a visitor who passed is trusted. The secret key is never shown again; leave it empty to keep it. A value set here takes precedence over the [config file](/docs/v1/configuration/#challenge).

**Block & error pages:** see [Block page](#block-page) and [Error pages](#error-pages) below.

**Alerts** (admins only): channels to send alerts to (Slack, Discord, Telegram, ntfy, email or a webhook), which events to send, and the attack spike threshold. **Send test alert** sends a message to the channels in the form, saved or not. Each channel shows when it last sent and the last error. Saved secrets (webhook URLs, bot tokens, passwords) are never shown again; leave them as they are to keep them. See [alerts](/docs/v1/configuration/#alerts).

**Account** (also in the account menu, top right, as **Password and two-factor**)

- **Change password:** changing your password signs out your other sessions. The password must be at least 10 characters.
- **Two-factor sign-in:** click **Turn on two-factor sign-in**, scan the QR code with an authenticator app (or type the setup key), and enter the 6-digit code. Once it's on, every sign-in asks for a code. Turning it off needs your password and a current code.
- **Sign out.**

**Users**

Everyone who signs in to the dashboard has their own account and one of three roles:

| Role | Can |
|---|---|
| **Admin** | Everything, including adding, changing and removing users |
| **Editor** | Change sites, access rules, exceptions and settings, and use Under attack mode; not manage users |
| **Viewer** | See every page; change only their own password and two-factor sign-in |

- **Add a user:** enter a user name (such as `alex` or an email address) and a role. HostWall shows a first password once; give it to the person, who must choose their own at the first sign-in.
- **Role:** change it in the list. There is always at least one admin: the last one can't be changed or removed.
- **New password:** for someone who lost their password or phone. Their old password and two-factor sign-in stop working and they are signed out everywhere; HostWall shows a new first password.
- **Remove:** signs the user out and deletes the account. You can't remove yourself.

Every change is recorded on the Activity page. Accounts from before v1.1 are admins. If no admin can sign in, `hostwall admin reset` on the server gives `admin` a new password and the admin role (see [CLI](/docs/v1/cli/admin/#admin-reset)).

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

