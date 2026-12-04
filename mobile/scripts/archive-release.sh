#!/bin/bash
set -euo pipefail

: "${DP700_PRIVATE_BANK_PATH:?Set the absolute path to the private original question bank}"
: "${DP700_RELEASE_APPROVAL_PATH:?Set the absolute path to its per-question approval manifest}"
: "${DP700_ARCHIVE_PATH:?Set the output path for the release archive}"
: "${DEVELOPMENT_TEAM:?Set the Apple Developer team ID}"

node scripts/prepare-release.cjs
node scripts/check-release.cjs
xcodebuild -project ios/App/App.xcodeproj -scheme App -configuration Release \
  -destination 'generic/platform=iOS' -archivePath "$DP700_ARCHIVE_PATH" \
  -allowProvisioningUpdates DEVELOPMENT_TEAM="$DEVELOPMENT_TEAM" archive
