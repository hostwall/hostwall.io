---
title: "admin reset and hash-password"
description: "hostwall admin reset and hash-password: give the dashboard admin a new password, and hash passwords for a site password gate."
source: "docs/cli.md"
---
## admin reset

Give the dashboard user `admin` a new random password, turn its two-factor sign-in off, make it an admin again (or create it) and sign it out everywhere. Other users are not changed. Use it when you forget your password or lose your 2FA device. Sites, exceptions and events are kept.

| Flag | Meaning |
| --- | --- |
| `--yes` | Don't ask for confirmation |

```sh
sudo hostwall admin reset
```

```
This resets the admin password, turns 2FA off and signs everyone out. Type 'reset' to continue: reset
✔ Admin access reset (2FA is off; everyone was signed out).

  Username: admin
  Password: H3TQ-8WZK-M2PD-7XRA

You'll choose a new password when you sign in.
```

The new password is also written to `/var/lib/hostwall/initial-admin.txt`. Sign in with it, choose your own password, and turn 2FA back on in **Settings → Account**.

## hash-password

Read a password from standard input and print its bcrypt hash, for a site's `password.users[].hash` in the config file (see [Password gate](/docs/v1/configuration/#password-gate)). The password is read from input, not the command line, so it stays out of your shell history. It must be 10 to 72 characters.

```sh
hostwall hash-password
```

```
Password (10 or more characters, then Enter): my staging password
$2a$12$Vq0m2y...
```

What you type is shown on screen; to keep it hidden, read it from a file: `hostwall hash-password < password.txt`.

