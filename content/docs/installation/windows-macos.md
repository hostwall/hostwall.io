---
title: "Windows and macOS"
description: "Run HostWall on Windows and macOS: downloads, default paths and current limitations."
source: "docs/install.md"
---
## Windows

Windows builds are available, but there is **no Windows service yet** (it is on the [roadmap](https://github.com/hostwall/hostwall/blob/master/ROADMAP.md)). HostWall runs in a terminal window.

1. Download `hostwall_<version>_windows_amd64.zip` (or `arm64`) from the [releases page](https://github.com/hostwall/hostwall/releases) and unzip it, for example to `C:\hostwall`.
2. Open PowerShell and run:

   ```powershell
   cd C:\hostwall
   .\hostwall.exe run
   ```

3. Windows Defender Firewall may ask whether to allow HostWall to accept connections. Allow it on the networks where visitors reach it.
4. The initial username (`admin`) and password are printed in the window and written to `C:\ProgramData\hostwall\data\initial-admin.txt`. The dashboard is at https://127.0.0.1:9443.

| | Default path on Windows |
| --- | --- |
| Config file | `C:\ProgramData\hostwall\hostwall.yaml` |
| Data directory | `C:\ProgramData\hostwall\data` |

To keep HostWall running after you sign out, you can start it from a scheduled task at startup. This isn't tested or supported yet.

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

