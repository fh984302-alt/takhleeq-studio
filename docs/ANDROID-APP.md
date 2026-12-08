# Android app packaging

**Status: guide only; no APK or AAB has been built.**

The current project is a responsive web app. A later Android wrapper can use Capacitor after the web app is tested and its offline behavior is stable.

## Planned build steps
1. Install a supported Node.js LTS release and Android Studio.
2. Add Capacitor dependencies and initialize the app identifier after choosing a permanent reverse-domain ID.
3. Configure the web output directory and Android platform.
4. Test navigation, local storage, file import/export, keyboard behavior and offline mode on a real Android device.
5. Configure signing securely and build a release Android App Bundle (AAB).

Do not commit signing keys, passwords, keystores or private API keys. Store release secrets in a secure local or CI secret manager.