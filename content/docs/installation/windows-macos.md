---
title: "Windows and macOS"
description: "Run HostWall on Windows as a Windows service, and on macOS: downloads, default paths and firewall rules."
source: "docs/install.md"
---
## Windows

HostWall runs on Windows as a Windows service, or in a terminal window for a quick try.

1. Download `hostwall_<version>_windows_amd64.zip` (or `arm64`) from the [releases page](https://github.com/hostwall/hostwall/releases) and unzip it, for example to `C:\hostwall`.
2. Open PowerShell **as Administrator** and install the service:

   ```powershell
   cd C:\hostwall
   .\hostwall.exe service install
   ```

   It starts at once, starts with Windows and restarts if it stops unexpectedly. To try HostWall without a service, run `.\hostwall.exe run` instead; it stops when you close the window.

3. Let visitors reach ports 80 and 443 through Windows Defender Firewall:

   ```powershell
   New-NetFirewallRule -DisplayName "HostWall" -Direction Inbound -Protocol TCP -LocalPort 80,443 -Action Allow
   New-NetFirewallRule -DisplayName "HostWall HTTP/3" -Direction Inbound -Protocol UDP -LocalPort 443 -Action Allow
   ```

4. The initial username (`admin`) and password are written to `C:\ProgramData\hostwall\data\initial-admin.txt` (and to the log, or the window with `run`). The dashboard is at https://127.0.0.1:9443.

| | Default path on Windows |
| --- | --- |
| Config file | `C:\ProgramData\hostwall\hostwall.yaml` |
| Data directory | `C:\ProgramData\hostwall\data` |
| Service log | `C:\ProgramData\hostwall\hostwall.log` |

Control the service with `hostwall service start`, `stop`, `status` and `uninstall`, or from the Services app (`services.msc`). After editing the config, run `hostwall reload` or restart the service. `hostwall upgrade` restarts the service for you. See the [CLI reference](/docs/v1/cli/service/).

## macOS

The install script works on macOS and installs only the binary:

```sh
curl -fsSL https://www.hostwall.io/install | sh
sudo hostwall run
```

Or download the `darwin` archive from the releases page. There is no launchd service yet.

| | Default path on macOS |
| --- | --- |
| Config file | `/usr/local/etc/hostwall/hostwall.yaml` |
| Data directory | `/usr/local/var/hostwall` |

---

