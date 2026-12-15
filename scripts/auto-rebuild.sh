#!/usr/bin/env bash

typeset -A timestamps

while true; do
	did_build=0
	files=(Model_*/*.js Utilities/*.css Utilities/*.html Utilities/*.js)
	times=($(stat -c '%Y' ${files[@]}))
	i=0
	for file in ${files[@]}; do
		mtime=${times[${i}]}
		if ! ((did_build)) && (! [[ -v timestamps["${file}"] ]] ||
			((mtime > timestamps[${file}]))); then
			echo "Changes found in ${file}, rebuilding..."
			scripts/build.sh
			echo
			did_build=1
		fi
		timestamps[${file}]="${mtime}"
		((++i))
	done
	sleep 3
done
