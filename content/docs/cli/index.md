---
title: "CLI"
description: "The hostwall command-line interface: commands, common flags, running as root and exit codes."
source: "docs/cli.md"
---
Everything HostWall does goes through one binary, `hostwall`.

```
hostwall <command> [flags]
```

| Command | What it does |
| --- | --- |
| [`run`](/docs/v1/cli/server/#run) | Start the proxy, WAF and dashboard |
| [`validate`](/docs/v1/cli/server/#validate) | Check the configuration file |
| [`reload`](/docs/v1/cli/server/#reload) | Apply configuration changes to a running HostWall |
| [`status`](/docs/v1/cli/server/#status) | Show whether HostWall is running, its sites and recent traffic |
| [`health`](/docs/v1/cli/server/#health) | Exit 0 if HostWall is running (for Docker and scripts); see also `GET /healthz` |
| [`site`](/docs/v1/cli/site/) | Add, list, remove or change protected sites |
| [`logs`](/docs/v1/cli/logs/) | Show security events (blocked and monitored requests) |
| [`backup`](/docs/v1/cli/backup/#backup) | Write config, data and certificates to one file |
| [`restore`](/docs/v1/cli/backup/#restore) | Restore from a backup file |
| [`admin reset`](/docs/v1/cli/admin/#admin-reset) | Give `admin` a new random password and turn 2FA off, for example after losing your phone |
| [`hash-password`](/docs/v1/cli/admin/#hash-password) | Hash a password for a site's password gate |
| [`service`](/docs/v1/cli/service/) | Install and control the Windows service |
| [`upgrade`](/docs/v1/cli/upgrade/#upgrade) | Upgrade to the latest signed release |
| [`version`](/docs/v1/cli/upgrade/#version) | Print version information |
| `help` | Show the command list |

Run `hostwall <command> --help` to see a command's flags.

## Common flags

Every command except `version` and `help` accepts:

| Flag | Default | Meaning |
| --- | --- | --- |
| `--config <file>` | `/etc/hostwall/hostwall.yaml` on Linux (see [file locations](/docs/v1/ports-and-files/#file-locations)) | Config file. Also settable with `HOSTWALL_CONFIG`. |
| `--data <dir>` | `server.data_dir`, else `/var/lib/hostwall` on Linux | Data directory. Overrides `server.data_dir`. |

Flags can be written as `--flag value`, `--flag=value` or `-flag value`.

## Running commands as root

On Linux, the data directory belongs to the `hostwall` user and isn't readable by others. Run CLI commands with `sudo`:

```sh
sudo hostwall status
```

When run as root, the CLI switches to the owner of the data directory (the `hostwall` user) before it opens the database, so files it creates stay usable by the service. Without `sudo`, commands that read the database fail with `no hostwall database in /var/lib/hostwall`.

## Exit codes

| Code | Meaning |
| --- | --- |
| `0` | Success (also for `--help`) |
| `1` | The command failed. The error is printed as `hostwall <command>: <error>`. |
| `2` | Wrong usage, or an unknown command. Usage help is printed. |

---

