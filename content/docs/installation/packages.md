---
title: ".deb and .rpm packages"
description: "Install HostWall on Debian, Ubuntu, Fedora or RHEL from a .deb or .rpm package: what it sets up, upgrading and removing."
source: "docs/install.md"
---
Each release has `.deb` and `.rpm` packages for x86-64 and ARM64 on the [releases page](https://github.com/hostwall/hostwall/releases). They set up the same service, user and folders as the install script, with the binary in `/usr/bin/hostwall`.

```sh
# Debian, Ubuntu
curl -fLO https://github.com/hostwall/hostwall/releases/download/v<version>/hostwall_<version>_linux_amd64.deb
sudo apt install ./hostwall_<version>_linux_amd64.deb

# Fedora, RHEL, Rocky, Alma
sudo dnf install https://github.com/hostwall/hostwall/releases/download/v<version>/hostwall_<version>_linux_amd64.rpm
```

The package starts HostWall and prints where the initial admin password is. To upgrade, install the newer package the same way; `hostwall upgrade` points you to it instead of replacing the binary. Removing the package (`sudo apt remove hostwall`) keeps your config and data; `sudo apt purge hostwall` deletes them. An apt and dnf repository, for updates with `apt upgrade`, is planned.

