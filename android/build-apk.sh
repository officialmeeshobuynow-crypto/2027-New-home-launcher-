#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
SDK="${ANDROID_HOME:-/opt/android-sdk}"
BT="$SDK/build-tools/35.0.0"
PLATFORM="$SDK/platforms/android-34/android.jar"

BUILD_DIR="$SCRIPT_DIR/build-direct"
RES_DIR="$SCRIPT_DIR/app/src/main/res"
ASSETS_DIR="$SCRIPT_DIR/app/src/main/assets"
JAVA_DIR="$SCRIPT_DIR/app/src/main/java"
MANIFEST="$SCRIPT_DIR/app/src/main/AndroidManifest.xml"
KEYSTORE="$SCRIPT_DIR/plushhome-release-v2.jks"
OUT_APK="$REPO_ROOT/PlushHome-3D-Launcher.apk"

rm -rf "$BUILD_DIR"
mkdir -p "$BUILD_DIR/compiled_res" "$BUILD_DIR/gen" "$BUILD_DIR/classes" "$BUILD_DIR/dex"

# 1. Copy latest Vite dist/ into Android assets/www
rm -rf "$ASSETS_DIR/www"
mkdir -p "$ASSETS_DIR/www"
cp -r "$REPO_ROOT/dist/"* "$ASSETS_DIR/www/"

# 2. Compile resources with aapt2
"$BT/aapt2" compile --dir "$RES_DIR" -o "$BUILD_DIR/compiled_res/res.zip"

# 3. Link resources + manifest + assets DIRECTLY into binary APK (no proto conversion)
"$BT/aapt2" link \
  -o "$BUILD_DIR/unsigned.apk" \
  -I "$PLATFORM" \
  --manifest "$MANIFEST" \
  -A "$ASSETS_DIR" \
  --java "$BUILD_DIR/gen" \
  --min-sdk-version 23 \
  --target-sdk-version 34 \
  --version-code 5 \
  --version-name "2.0.3" \
  "$BUILD_DIR/compiled_res/res.zip"

# 4. Compile Java sources (exclude sensitive NotificationListenerService)
javac -source 11 -target 11 \
  -cp "$PLATFORM" \
  -d "$BUILD_DIR/classes" \
  $(find "$JAVA_DIR" "$BUILD_DIR/gen" -name "*.java" ! -name "PlushNotificationListener.java")

# 5. Convert classes to classes.dex using d8
"$BT/d8" --lib "$PLATFORM" --min-api 23 --output "$BUILD_DIR/dex" \
  $(find "$BUILD_DIR/classes" -name "*.class")

# 6. Inject classes.dex into APK
(cd "$BUILD_DIR/dex" && zip -q -u "$BUILD_DIR/unsigned.apk" classes.dex)

# 7. Align APK (4-byte alignment for resources.arsc & uncompressed files)
"$BT/zipalign" -f -p 4 "$BUILD_DIR/unsigned.apk" "$BUILD_DIR/aligned.apk"

# 8. Generate universally-compatible signing keystore (backdated startdate + SHA256withRSA)
if [ ! -f "$KEYSTORE" ]; then
  keytool -genkeypair -v \
    -keystore "$KEYSTORE" \
    -alias plushhome \
    -keyalg RSA -keysize 2048 \
    -sigalg SHA256withRSA \
    -startdate 2024/01/01 \
    -validity 10000 \
    -storepass plushhome2027 \
    -keypass plushhome2027 \
    -dname "CN=PlushHome 3D Launcher, OU=Mobile, O=PlushHome, L=Mumbai, S=MH, C=IN" \
    >/dev/null 2>&1
fi

# 9. Sign APK with v1 + v2 + v3 schemes (Android 6 through Android 16)
"$BT/apksigner" sign \
  --ks "$KEYSTORE" \
  --ks-key-alias plushhome \
  --ks-pass pass:plushhome2027 \
  --key-pass pass:plushhome2027 \
  --min-sdk-version 21 \
  --v1-signing-enabled true \
  --v2-signing-enabled true \
  --v3-signing-enabled true \
  --out "$OUT_APK" \
  "$BUILD_DIR/aligned.apk"

# 10. Verify APK signature + alignment + certificate details
"$BT/zipalign" -c 4 "$OUT_APK"
"$BT/apksigner" verify -v --min-sdk-version 21 --print-certs "$OUT_APK" | head -n 14
keytool -list -v -keystore "$KEYSTORE" -storepass plushhome2027 | grep -E 'Signature algorithm|Valid from'
ls -lh "$OUT_APK"
