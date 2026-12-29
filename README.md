# ClosePMs

A plugin for [The Lounge](https://thelounge.chat) that closes every open private-message tab on the current IRC network. Requires The Lounge 4.5 or newer in the 4.x series.

## Install with Docker Compose

Run this from your Compose project directory with the [official The Lounge image](https://github.com/thelounge/thelounge-docker) and a running service named `thelounge`. This downloads the source for ClosePMs v1.1.0 from GitHub and installs it on your persistent Lounge volume. No GitHub token is needed.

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

To update, set `rev` to the new release's commit SHA and rerun the command.

## Install from GitHub Packages

Run these steps as the OS user that runs The Lounge. Open the `packages` directory next to The Lounge's `config.js`. The following command uses the default npm or source installation path.

```sh
cd "${THELOUNGE_HOME:-$HOME/.thelounge}/packages"
```

For a system package, check `/etc/thelounge/packages`.

Create or edit `.npmrc` in that directory. Set its permissions to `0600` and add these lines, replacing `YOUR_TOKEN` with a [classic GitHub personal access token with `read:packages`](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-npm-registry#authenticating-with-a-personal-access-token). Your account must have access to the package.

```ini
@alyx:registry=https://npm.pkg.github.com/
//npm.pkg.github.com/:_authToken=YOUR_TOKEN
```

Run the install command from the same directory.

```sh
npm_config="$PWD/.npmrc" thelounge install @alyx/thelounge-plugin-closepms
```

The `npm_config` setting tells the installer's metadata lookup where to find `.npmrc`. The bundled Yarn process reads that same file from the `packages` directory. Keep the token in this protected file for subsequent installs and updates.

For a source checkout, replace `thelounge` with `node /absolute/path/to/thelounge/index.js`. To update, rerun the install command and restart The Lounge. If you had the old unscoped npm package, run `thelounge uninstall thelounge-plugin-closepms` after the scoped install succeeds, then restart The Lounge.

## Usage

Type `/closepms` in any tab on the IRC network you want to clean up. The command also works while that network is disconnected.

## Publishing

Bump the version in `package.json`, then publish a GitHub release tagged with that version prefixed by `v`, such as `v1.1.0`. GitHub Actions runs the tests and publishes the package to GitHub Packages. After the first publish, set the package visibility to **Public** if you want other GitHub users to be able to install it with their own tokens.
