---
title: "Install script"
description: "Install HostWall on Linux with one command: what the install script does, its environment variables, upgrading and uninstalling."
source: "docs/install.md"
---
```sh
curl -fsSL https://www.hostwall.io/install | sh
```

Run it as a normal user with `sudo`, or as root. You can read the script first: it is [`scripts/install.sh`](https://github.com/hostwall/hostwall/blob/master/scripts/install.sh) in this repository.

## What it does

1. Detects your OS (`linux` or `darwin`) and CPU (`amd64` or `arm64`).
2. Finds the latest release on GitHub (or uses `HOSTWALL_VERSION`).
3. Downloads `hostwall_<version>_<os>_<arch>.tar.gz` and `checksums.txt` from the GitHub release (or from `HOSTWALL_BASE_URL`), and checks the archive's SHA-256 checksum. It stops if the checksum doesn't match.
4. Installs the binary to `/usr/local/bin/hostwall`.

Then, **on Linux with systemd only** (and unless `HOSTWALL_NO_SERVICE=1`):

5. Creates a `hostwall` system user with no login shell.
6. Creates `/etc/hostwall` and `/var/lib/hostwall` (owned by `hostwall`, mode `0700`).
7. Writes a minimal `/etc/hostwall/hostwall.yaml` if none exists. An existing file is never touched.
8. Installs the systemd unit from the release archive to `/etc/systemd/system/hostwall.service`, then enables and starts the service (or restarts it if it was already running).
9. Waits for HostWall to create the dashboard user **admin**, then prints the SSH tunnel command and the initial password.

On macOS, or on Linux without systemd, the script stops after step 4 and tells you to start HostWall with `sudo hostwall run`.


:::info[Note]

The script checks the SHA-256 checksum from the release. It does not check the release signature. To verify the signature yourself, use the [manual install](/docs/v1/installation/manual/#manual-binary-install). `hostwall upgrade` always checks the signature.

:::


## Environment variables

| Variable | Example | Effect |
| --- | --- | --- |
| `HOSTWALL_VERSION` | `v1.0.0` | Install this version instead of the latest |
| `HOSTWALL_NO_SERVICE` | `1` | Only install the binary; don't create the user, directories or service |
| `HOSTWALL_BASE_URL` | `https://mirror.example.com/hostwall/v1.0.0` | Download the archive and `checksums.txt` from this URL instead of GitHub (mirrors, CI). Requires `HOSTWALL_VERSION`. |

Pass them to `sh`, not to `curl`:

```sh
curl -fsSL https://www.hostwall.io/install | HOSTWALL_VERSION=v1.0.0 sh
curl -fsSL https://www.hostwall.io/install | HOSTWALL_NO_SERVICE=1 sh
```

## Upgrading

The easiest way is the built-in upgrade command:

```sh
sudo hostwall upgrade
```

It downloads the latest release, verifies its signature and checksum, replaces the binary (keeping the old one as `hostwall.old`), restarts the service, and rolls back to the previous binary if the new version doesn't come up healthy within 45 seconds. Use `sudo hostwall upgrade --check` to only check for a new version. See the [CLI reference](/docs/v1/cli/upgrade/#upgrade).

Re-running the install script also upgrades: it replaces the binary and restarts the service. It keeps your config and data, but it does overwrite `/etc/systemd/system/hostwall.service` with the unit file from the release. Put local changes to the unit in a drop-in (`sudo systemctl edit hostwall`) so they survive.

## Uninstall

Remove the service and the binary, and keep your config and data (sites, certificates, accounts) for a later reinstall:

```sh
curl -fsSL https://www.hostwall.io/install | sh -s -- uninstall
```

Remove everything, including `/etc/hostwall`, `/var/lib/hostwall` and the `hostwall` user. Take a backup first if you might want your data back (`sudo hostwall backup --out /tmp/hostwall-backup.tar.gz`):

```sh
curl -fsSL https://www.hostwall.io/install | sh -s -- uninstall --purge
```

Or by hand: `sudo systemctl disable --now hostwall`, remove `/etc/systemd/system/hostwall.service` and `/usr/local/bin/hostwall`, then (for a full removal) `/etc/hostwall`, `/var/lib/hostwall` and the `hostwall` user.

---

