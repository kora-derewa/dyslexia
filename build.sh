#!/bin/bash
set -e

echo "=== Building OpenDyslexic Extension ==="

# Clean
rm -rf dist/ dist-firefox/

# Create dist dirs
mkdir -p dist/icons dist/fonts dist/popup
mkdir -p dist-firefox/icons dist-firefox/fonts dist-firefox/popup

# Copy files
cp icons/icon16.png icons/icon48.png icons/icon128.png dist/icons/
cp icons/icon16.png icons/icon48.png icons/icon128.png dist-firefox/icons/
cp fonts/*.woff2 dist/fonts/
cp fonts/*.woff2 dist-firefox/fonts/
cp popup/popup.html popup/popup.css popup/popup.js dist/popup/
cp popup/popup.html popup/popup.css popup/popup.js dist-firefox/popup/
cp content.js background.js dist/
cp content.js background.js dist-firefox/

# Manifests
cp manifest.json dist/manifest.json
cp manifest-firefox.json dist-firefox/manifest.json

# Package
cd dist && zip -r ../opendyslexic-chrome.zip . && cd ..
cd dist-firefox && zip -r ../opendyslexic-firefox.zip . && cd ..

echo ""
echo "=== Done ==="
echo "Chrome:  opendyslexic-chrome.zip"
echo "Firefox: opendyslexic-firefox.zip"
