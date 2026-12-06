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

The sidebar has the pages **Overview**, **Analytics**, **Sites**, **Attacks** and **Requests**, then **Access rules**, **Exceptions**, **Activity** and **Settings**. The dashboard follows your system's light or dark theme; the theme switch (System, Light, Dark) lets you pick one. Press `?` to see keyboard shortcuts.

Everything you change in the dashboard applies immediately, without a restart. Sites from the config file are shown with a **Config file** tag and can only be changed in the file.

