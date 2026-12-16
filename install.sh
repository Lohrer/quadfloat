#!/usr/bin/env bash

# Install
dir="$(dirname "$(realpath "${BASH_SOURCE[0]}")")"
kpackagetool6 --type=KWin/Script --install $dir || kpackagetool6 --type=KWin/Script --upgrade $dir

# Enable
#kwriteconfig6 --file kwinrc --group Plugins --key quadrant-snapEnabled true
#qdbus6 org.kde.KWin /KWin reconfigure

