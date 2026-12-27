#!/bin/sh
set -eu

repo_root=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)
exec docker build -f "$repo_root/Docker/Dockerfile" -t kostek/ruby-blog "$repo_root"
