@echo off
rem Abre o site num servidor local (precisa do Python instalado)
cd /d "%~dp0"
start "" http://localhost:8765/
python ferramentas\servidor.py 8765
