#!/usr/bin/env bash

str=""
index=0

while [[ $index -le 11 ]]; do
    str+="-"
    echo -ne "\r$str"
    sleep 0.3
    ((index++))
done

echo
