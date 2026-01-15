#!/bin/bash
cd /Users/jime0083/test/DanceMirror
npx expo prebuild --platform ios --no-install
cd ios
pod install
echo "Build completed successfully"
