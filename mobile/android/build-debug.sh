#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")"
sdk="${ANDROID_SDK_ROOT:-${ANDROID_HOME:-$HOME/Library/Android/sdk}}"
tools="$sdk/build-tools/${USERS_ANDROID_BUILD_TOOLS:-36.1.0}"
platform="$sdk/platforms/android-35/android.jar"
output="${1:-/tmp/users-android}"
mkdir -p "$output"/{generated,classes,dex}
output="$(cd "$output" && pwd)"

"$tools/aapt2" compile --dir res -o "$output/resources.zip"
"$tools/aapt2" link --manifest AndroidManifest.xml -I "$platform" --java "$output/generated" \
  -o "$output/resources.apk" "$output/resources.zip"
javac --release 11 -classpath "$platform" -d "$output/classes" \
  src/mx/users/agencia/*.java "$output/generated/mx/users/agencia/R.java"
jar --create --file "$output/classes.jar" -C "$output/classes" .
"$tools/d8" --lib "$platform" --min-api 26 --output "$output/dex" "$output/classes.jar"
cp "$output/resources.apk" "$output/unsigned.apk"
jar --update --file "$output/unsigned.apk" -C "$output/dex" classes.dex
"$tools/zipalign" -f 4 "$output/unsigned.apk" "$output/aligned.apk"
if [[ ! -f "$output/debug.keystore" ]]; then
  keytool -genkeypair -keystore "$output/debug.keystore" -storepass android -alias androiddebugkey \
    -keypass android -dname "CN=USERS Android Debug" -keyalg RSA -keysize 2048 -validity 3650
fi
"$tools/apksigner" sign --ks "$output/debug.keystore" --ks-pass pass:android \
  --out "$output/users-agencia-debug.apk" "$output/aligned.apk"
"$tools/apksigner" verify "$output/users-agencia-debug.apk"
printf '%s\n' "$output/users-agencia-debug.apk"
