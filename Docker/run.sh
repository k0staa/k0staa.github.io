#!/bin/sh
set -eu

repo_root=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)
exec docker run --rm -p 127.0.0.1:4001:4001 -v "$repo_root:/blog" kostek/ruby-blog "$@"
