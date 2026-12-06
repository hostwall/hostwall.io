---
title: "About the dashboard"
description: "How to open the HostWall dashboard and find your way around it."
source: "docs/dashboard.md"
---
The dashboard is built into HostWall: there's nothing extra to install. It listens on `127.0.0.1:9443` with a self-signed certificate. Open it through an SSH tunnel:

```sh
ssh -L 9443:127.0.0.1:9443 you@your-server
# then browse to https://localhost:9443
```

The first time, sign in as `admin` with the initial password. See [First sign-in](/docs/v1/first-sign-in/).

The sidebar has the pages **Overview**, **Analytics**, **Sites**, **Attacks** and **Requests**, then **Access rules**, **Exceptions**, **Activity** and **Settings**. At the bottom are **Docs**, **Collapse** and the version you're running, with a **Latest** link to the newest release on GitHub. When a newer release is out, the link reads **New vX.Y.Z** and the dot turns amber; upgrade with `sudo hostwall upgrade` (see [Upgrading](/docs/v1/upgrading/)). Turn the check off with [`server.update_check: false`](/docs/v1/configuration/#server). The dashboard follows your system's light or dark theme; the theme switch (System, Light, Dark) lets you pick one. Press `?` to see keyboard shortcuts.

Everything you change in the dashboard applies immediately, without a restart. Sites from the config file are shown with a **Config file** tag and can only be changed in the file.

