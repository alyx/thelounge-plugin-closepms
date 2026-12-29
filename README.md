# ClosePMs

Close every private-message tab on the current IRC network with `/closepms`. Run it in any tab on that network, even while disconnected. Requires [The Lounge](https://thelounge.chat) 4.5 or newer in the 4.x series.

## Install with Docker Compose

From your Compose project directory, run this command for a running `thelounge` service using the [official image](https://github.com/thelounge/thelounge-docker). It installs ClosePMs v1.1.0 on the persistent Lounge volume and restarts the service. No GitHub token is needed.

```sh
docker compose exec -T thelounge sh -euc '
  rev=f4e08d357e7ead619473ce18df182c5d29e284a9
  dir="$THELOUNGE_HOME/plugin-sources/closepms/$rev"
  mkdir -p "$dir"
  set -o pipefail
  wget -qO- "https://codeload.github.com/alyx/thelounge-plugin-closepms/tar.gz/$rev" |
    tar -xz --strip-components=1 -C "$dir"
  thelounge install "file:$dir"
' && docker compose restart thelounge
```

To update, set `rev` to the new [release tag](https://github.com/alyx/thelounge-plugin-closepms/releases) and rerun the command.

## Install from GitHub Packages

Run these commands as the OS user that runs The Lounge. Go to the `packages` folder next to `config.js`, usually `~/.thelounge/packages` or `/etc/thelounge/packages` for a system package.

```sh
cd "${THELOUNGE_HOME:-$HOME/.thelounge}/packages"
```

Create or edit `.npmrc` in that folder and set its permissions to `0600`. Replace `YOUR_TOKEN` below with a [classic GitHub token with `read:packages`](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-npm-registry#authenticating-with-a-personal-access-token) from an account with access to the package.

```ini
@alyx:registry=https://npm.pkg.github.com/
//npm.pkg.github.com/:_authToken=YOUR_TOKEN
```

Run the install command from the same directory.

```sh
npm_config="$PWD/.npmrc" thelounge install @alyx/thelounge-plugin-closepms
```

For a source checkout, use `node /absolute/path/to/thelounge/index.js` in place of `thelounge`. Restart The Lounge after installing or updating.

If you're replacing the old unscoped plugin, run `thelounge uninstall thelounge-plugin-closepms` in the same environment and restart The Lounge.
