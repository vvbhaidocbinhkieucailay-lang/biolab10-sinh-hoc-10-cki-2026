@echo off
chcp 65001 >nul
title BioLab 10 - Local Review Server
echo Dang khoi dong may chu on tap Sinh hoc 10 tai http://127.0.0.1:8765/ ...
start "" http://127.0.0.1:8765/
python -m http.server 8765 --bind 127.0.0.1
pause
