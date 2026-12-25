#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
SDK="${ANDROID_HOME:-/opt/android-sdk}"
BT="$SDK/build-tools/35.0.0"
PLATFORM="$SDK/platforms/android-35/android.jar"

BUILD_DIR="$SCRIPT_DIR/build-direct"
RES_DIR="$SCRIPT_DIR/app/src/main/res"
ASSETS_DIR="$SCRIPT_DIR/app/src/main/assets"
JAVA_DIR="$SCRIPT_DIR/app/src/main/java"
MANIFEST="$SCRIPT_DIR/app/src/main/AndroidManifest.xml"
KEYSTORE="$SCRIPT_DIR/plushhome-release.jks"
OUT_APK="$REPO_ROOT/PlushHome-3D-Launcher.apk"

rm -rf "$BUILD_DIR"
mkdir -p "$BUILD_DIR/compiled_res" "$BUILD_DIR/gen" "$BUILD_DIR/classes" "$BUILD_DIR/dex"

# 1. Copy latest Vite dist/ into Android assets/www
rm -rf "$ASSETS_DIR/www"
mkdir -p "$ASSETS_DIR/www"
cp -r "$REPO_ROOT/dist/"* "$ASSETS_DIR/www/"

# 2. Compile resources with aapt2
"$BT/aapt2" compile --dir "$RES_DIR" -o "$BUILD_DIR/compiled_res/res.zip"

# 3. Link resources + manifest + assets into unsigned base APK
"$BT/aapt2" link \
  --proto-format \
  -o "$BUILD_DIR/base-proto.apk" \
  -I "$PLATFORM" \
  --manifest "$MANIFEST" \
  -A "$ASSETS_DIR" \
  --java "$BUILD_DIR/gen" \
  --min-sdk-version 24 \
  --target-sdk-version 35 \
  --version-code 2 \
  --version-name "2.0.0" \
  "$BUILD_DIR/compiled_res/res.zip"

"$BT/aapt2" convert --output-format binary "$BUILD_DIR/base-proto.apk" -o "$BUILD_DIR/unsigned.apk"

# 4. Compile Java sources (targeting Java 11 bytecode for full Android compatibility)
javac -source 11 -target 11 \
  -cp "$PLATFORM" \
  -d "$BUILD_DIR/classes" \
  $(find "$JAVA_DIR" "$BUILD_DIR/gen" -name "*.java")

# 5. Convert classes to classes.dex using d8
"$BT/d8" --lib "$PLATFORM" --min-api 24 --output "$BUILD_DIR/dex" \
  $(find "$BUILD_DIR/classes" -name "*.class")

# 6. Inject classes.dex into APK
(cd "$BUILD_DIR/dex" && zip -q -u "$BUILD_DIR/unsigned.apk" classes.dex)

# 7. Align APK
"$BT/zipalign" -f -p 4 "$BUILD_DIR/unsigned.apk" "$BUILD_DIR/aligned.apk"

# 8. Generate signing keystore if missing
if [ ! -f "$KEYSTORE" ]; then
  keytool -genkeypair -v \
    -keystore "$KEYSTORE" \
    -alias plushhome \
    -keyalg RSA -keysize 2048 \
    -validity 10000 \
    -storepass plushhome2027 \
    -keypass plushhome2027 \
    -dname "CN=PlushHome 3D Launcher, OU=Mobile, O=PlushHome, L=Mumbai, S=MH, C=IN" \
    >/dev/null 2>&1
fi

# 9. Sign APK (v1 + v2 + v3 compatible with Android 7 through Android 16)
"$BT/apksigner" sign \
  --ks "$KEYSTORE" \
  --ks-key-alias plushhome \
  --ks-pass pass:plushhome2027 \
  --key-pass pass:plushhome2027 \
  --v1-signing-enabled true \
  --v2-signing-enabled true \
  --out "$OUT_APK" \
  "$BUILD_DIR/aligned.apk"

# 10. Verify APK signature
"$BT/apksigner" verify --print-certs "$OUT_APK" | head -n 6
ls -lh "$OUT_APK"
