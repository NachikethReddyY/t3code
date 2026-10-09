# Local Pi desktop build

The Pi provider branch can produce a separate macOS app for local experiments:

```sh
pnpm exec node scripts/build-desktop-artifact.ts --platform mac --target dmg --arch arm64 --build-version 0.0.38-pi.20260908.1 --output-dir release/pi
```

Versions ending in `-pi.<numbers>` use the name **T3 Code (Pi)**, T3's developer
icon, bundle ID `com.t3tools.t3code.pi`, and URL scheme `t3code-pi`.
Packaged Pi builds always use `~/.T3-Pi/userdata`, a separate `t3code-pi`
Electron profile, and an automatically selected backend port. They ignore an
inherited `T3CODE_HOME`, `T3CODE_PORT`, or development server URL to avoid
connecting to the ordinary installation. Automatic app updates are disabled.

Install the app from the DMG into Applications. Enable Pi Agent in Settings →
Providers, select the installed Pi executable, and set a separate session
directory such as `~/.T3-Pi/pi-sessions`. An empty Agent directory uses Pi's
existing configuration and credentials; setting it selects a separate Pi profile.

This local app is ad-hoc signed, without Apple notarization. Rebuild and replace
only **T3 Code (Pi).app** when updating. Ordinary release and nightly builds keep
their existing identities and paths.
