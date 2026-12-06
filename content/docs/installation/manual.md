---
title: "Manual and from source"
description: "Install the HostWall binary by hand with signature and checksum verification, or build it from source with Go."
source: "docs/install.md"
---
## Manual binary install

1. Download the archive for your platform, the checksum file and its signature from the [releases page](https://github.com/hostwall/hostwall/releases):

   ```sh
   VERSION=v1.0.0
   ARCH=amd64     # or arm64
   BASE="https://github.com/hostwall/hostwall/releases/download/$VERSION"
   curl -fLO "$BASE/hostwall_${VERSION#v}_linux_${ARCH}.tar.gz"
   curl -fLO "$BASE/checksums.txt"
   curl -fLO "$BASE/checksums.txt.sig"
   ```

2. Verify the signature on `checksums.txt`. Releases are signed with the project's Ed25519 release key, whose public half is `jxTCWQHoP2KGk/tVpa3V/1V3d7Dg4dyn7itVe8XuMKY=` (also built into HostWall, in `internal/update/key.go`). From a clone of the repository (needs Go):

   ```sh
   go run ./tools/release-sign verify jxTCWQHoP2KGk/tVpa3V/1V3d7Dg4dyn7itVe8XuMKY= /path/to/checksums.txt
   ```

   Releases also carry GitHub build-provenance attestations, so with the GitHub CLI you can check any file instead:

   ```sh
   gh attestation verify "hostwall_${VERSION#v}_linux_${ARCH}.tar.gz" --repo hostwall/hostwall
   ```

3. Check the archive against the signed checksums:

   ```sh
   sha256sum -c checksums.txt --ignore-missing
   ```

4. Unpack and install:

   ```sh
   tar -xzf "hostwall_${VERSION#v}_linux_${ARCH}.tar.gz"
   sudo install -m 0755 hostwall /usr/local/bin/hostwall
   hostwall version
   ```

5. To run it as a service, create the user and directories, and install the systemd unit that ships in the archive:

   ```sh
   sudo useradd --system --home-dir /var/lib/hostwall --shell /usr/sbin/nologin hostwall
   sudo mkdir -p /etc/hostwall /var/lib/hostwall
   sudo chown hostwall:hostwall /var/lib/hostwall
   sudo chmod 0700 /var/lib/hostwall
   sudo install -m 0644 packaging/systemd/hostwall.service /etc/systemd/system/hostwall.service
   sudo systemctl daemon-reload
   sudo systemctl enable --now hostwall
   ```

   A config file is optional. To start from the example, copy `examples/hostwall.yaml` from the archive to `/etc/hostwall/hostwall.yaml` and edit it (see the [configuration reference](/docs/v1/configuration/)).

Without systemd (for example Alpine with OpenRC), run `sudo hostwall run` under your init system or a process supervisor. There is no OpenRC script yet; contributions are welcome.

---

## Build from source

Requires **Go 1.27.4 or newer**. No C compiler is needed.

```sh
git clone https://github.com/hostwall/hostwall.git
cd hostwall
make build          # or: CGO_ENABLED=0 go build -trimpath -o bin/hostwall ./cmd/hostwall
./bin/hostwall version
```

`make build` puts the version from `git describe` into the binary. A plain `go build` reports the version as `dev`.

To cross-compile, set `GOOS` and `GOARCH`, for example `GOOS=linux GOARCH=arm64 make build`.

Then install the binary as in the [manual install](#manual-binary-install), from step 4.

### Try it locally without a domain

The repository has a local test setup that needs no admin rights, domain or certificates:

```sh
node examples/local/app.js                                  # a tiny test app on port 3000
./bin/hostwall run --config examples/local/hostwall.yaml    # prints the initial admin password
```

Open the dashboard at http://127.0.0.1:9443 and the protected test app at http://localhost:8080. The test app has links that send sample attacks.

---

