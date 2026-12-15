#!/usr/bin/env bash

typeset -A timestamps

first=1

while true; do
	did_build=0
	files=(scripts/build.sh
		Model_*/*.js
		Utilities/*.css
		Utilities/*.html
		Utilities/*.js)
	times=($(stat -c '%Y' ${files[@]}))
	i=0
	for file in ${files[@]}; do
		mtime=${times[${i}]}
		if ! ((did_build)) && (! [[ -v timestamps["${file}"] ]] ||
			((mtime > timestamps[${file}]))); then
			if ! ((first)); then
				echo
				echo "Changes found in ${file}, rebuilding..."
			fi
			first=0
			scripts/build.sh
			did_build=1
		fi
		timestamps[${file}]="${mtime}"
		((++i))
	done
	sleep 3
done
