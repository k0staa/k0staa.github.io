#!/bin/sh
exec bundle exec jekyll serve --port 4001 --host 0.0.0.0 "$@"
