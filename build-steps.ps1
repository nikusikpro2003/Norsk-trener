# steps:build (SPEC-8 §2.4): пересобирает content/steps.js — этапы по 10 элементов.
# Запуск:  powershell -ExecutionPolicy Bypass -File build-steps.ps1
# Состав существующих этапов не меняется: новые элементы базы попадают только в хвост (L.updateSteps в logic.js).
$ErrorActionPreference = "Stop"
[Console]::OutputEncoding = [Text.Encoding]::UTF8
$root = $PSScriptRoot
$out = Join-Path $root "content\steps.js"
if (-not (Test-Path $out)) { [IO.File]::WriteAllText($out, "window.NT_STEPS = {};`n", (New-Object Text.UTF8Encoding $false)) }
$browsers = @("${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe", "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe",
  "$env:ProgramFiles\Google\Chrome\Application\chrome.exe", "$env:LOCALAPPDATA\Google\Chrome\Application\chrome.exe")
$exe = $browsers | Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $exe) { throw "Нет Edge или Chrome. Открой tools/steps-build.html в браузере и сохрани текст между @@STEPS@@ и @@END@@ в content/steps.js." }
$page = "file:///" + ((Join-Path $root "tools\steps-build.html") -replace "\\", "/")
$profile = Join-Path $env:TEMP ("nt-steps-" + [guid]::NewGuid())
$dom = & $exe --headless=new --disable-gpu --no-first-run --user-data-dir="$profile" --allow-file-access-from-files --dump-dom $page 2>$null | Out-String
Remove-Item -Recurse -Force $profile -ErrorAction SilentlyContinue
$m = [regex]::Match($dom, "@@STEPS@@([\s\S]*?)@@END@@")
if (-not $m.Success) { throw "Генератор ничего не вернул. Открой tools/steps-build.html в браузере и посмотри ошибки в консоли." }
$js = [System.Net.WebUtility]::HtmlDecode($m.Groups[1].Value)
[IO.File]::WriteAllText($out, $js, (New-Object Text.UTF8Encoding $false))
$n = ([regex]::Matches($js, '^  "', "Multiline")).Count
Write-Host "content/steps.js: категорий $n"
