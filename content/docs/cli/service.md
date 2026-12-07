---
title: "service (Windows)"
description: "hostwall service: install HostWall as a Windows service that starts with Windows, and start, stop, check or remove it."
source: "docs/cli.md"
---
Windows only. Installs HostWall as a Windows service that starts with Windows and restarts if it stops unexpectedly. Run it in an **Administrator PowerShell**; `status` works in any PowerShell.

```powershell
.hostwall.exe service install
.hostwall.exe service status
```

| Subcommand | What it does |
| --- | --- |
| `install` | Checks that the config loads, registers the `HostWall` service to run `hostwall run` with the `--config` and `--data` you give, and starts it |
| `uninstall` | Stops and removes the service. The program, config and data stay. |
| `start` / `stop` | Starts or stops the service |
| `status` | Shows whether the service is running |

The service has no console, so it logs to `C:ProgramDatahostwallhostwall.log` (moved to `hostwall.log.old` at 20 MB). It runs as the LocalSystem account. To change its `--config` or `--data`, run `uninstall`, then `install` with the new flags.

On Linux the [install script](/docs/v1/installation/install-script/) sets up a systemd service instead.

