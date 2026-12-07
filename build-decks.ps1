# Собирает наборы из content/personal/index.json в content/personal/decks.js (window.NT_PERSONAL_DECKS).
# Запуск после изменения набора:  powershell -ExecutionPolicy Bypass -File build-decks.ps1
$ErrorActionPreference = "Stop"
$root = Join-Path $PSScriptRoot "content\personal"
$ix = [IO.File]::ReadAllText((Join-Path $root "index.json")) | ConvertFrom-Json
$decks = @()
foreach ($x in $ix.decks) {
  $file = Join-Path $root $x.file
  $raw = [IO.File]::ReadAllText($file) | ConvertFrom-Json
  if ($raw.parts) {
    $dir = Split-Path $file
    $items = @()
    foreach ($p in $raw.parts) { $items += ([IO.File]::ReadAllText((Join-Path $dir $p)) | ConvertFrom-Json).items }
    $raw | Add-Member -NotePropertyName items -NotePropertyValue $items -Force
    $raw.PSObject.Properties.Remove("parts")
  }
  $decks += $raw
  Write-Host ("{0}: {1} элементов" -f $x.id, $raw.items.Count)
}
$json = ConvertTo-Json -InputObject @($decks) -Depth 12 -Compress
$out = "/* Сгенерировано build-decks.ps1 из content/personal/index.json — не править вручную. */`r`nwindow.NT_PERSONAL_DECKS = " + $json + ";`r`n"
[IO.File]::WriteAllText((Join-Path $root "decks.js"), $out, (New-Object Text.UTF8Encoding $false))
Write-Host "content/personal/decks.js готов"
