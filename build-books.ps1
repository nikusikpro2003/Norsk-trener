# Собирает все книги из content/books/{bookId}/ в один файл content/books/books.js,
# который подключается в index.html и tests.html (сайт работает без fetch и без node).
# Структура папки книги (SPEC-5 §4.1):
#   structure.json, words.json          — исходные данные (обязательны)
#   book.json                           — доп. поля книги (необязательно)
#   chapters/{nn}.json                  — собранные главы (0 = «Før kapittel 1»)
#   exercises/{nn}/*.json               — задания главы; имя файла = коллекция (choice.json, wordOrder.json, luke.json …)
# Запуск: powershell -ExecutionPolicy Bypass -File build-books.ps1
$ErrorActionPreference = "Stop"
$root = Join-Path $PSScriptRoot "content\books"
$utf8 = New-Object System.Text.UTF8Encoding($false)
function Read-Json([string]$path) {
  $text = [IO.File]::ReadAllText($path, [Text.Encoding]::UTF8).TrimStart([char]0xFEFF)
  $null = $text | ConvertFrom-Json   # бросит ошибку, если JSON битый
  return $text
}
$out = New-Object System.Text.StringBuilder
[void]$out.AppendLine("/* Сгенерировано build-books.ps1 из папок content/books — не редактировать вручную. */")
[void]$out.AppendLine("(function (root) { var B = root.NT_BOOKS_RAW = root.NT_BOOKS_RAW || {};")
foreach ($dir in Get-ChildItem $root -Directory | Sort-Object Name) {
  $id = $dir.Name
  $structure = Join-Path $dir.FullName "structure.json"
  $words = Join-Path $dir.FullName "words.json"
  if (-not (Test-Path $structure) -or -not (Test-Path $words)) { Write-Warning "${id}: нет structure.json или words.json — пропущено"; continue }
  [void]$out.AppendLine("B[" + (ConvertTo-Json $id) + "] = {")
  [void]$out.AppendLine("structure: " + (Read-Json $structure) + ",")
  [void]$out.AppendLine("words: " + (Read-Json $words) + ",")
  $lexJson = Join-Path $dir.FullName "lexicon.json"
  [void]$out.AppendLine("lexicon: " + $(if (Test-Path $lexJson) { Read-Json $lexJson } else { "null" }) + ",")
  $bookJson = Join-Path $dir.FullName "book.json"
  [void]$out.AppendLine("book: " + $(if (Test-Path $bookJson) { Read-Json $bookJson } else { "null" }) + ",")
  [void]$out.AppendLine("chapters: {")
  $chDir = Join-Path $dir.FullName "chapters"
  if (Test-Path $chDir) {
    foreach ($f in Get-ChildItem $chDir -Filter *.json | Sort-Object Name) {
      [void]$out.AppendLine([string][int]$f.BaseName + ": " + (Read-Json $f.FullName) + ",")
    }
  }
  [void]$out.AppendLine("},")
  [void]$out.AppendLine("exercises: {")
  $exDir = Join-Path $dir.FullName "exercises"
  if (Test-Path $exDir) {
    foreach ($d in Get-ChildItem $exDir -Directory | Sort-Object Name) {
      [void]$out.AppendLine([string][int]$d.Name + ": {")
      foreach ($f in Get-ChildItem $d.FullName -Filter *.json | Sort-Object Name) {
        [void]$out.AppendLine((ConvertTo-Json $f.BaseName) + ": " + (Read-Json $f.FullName) + ",")
      }
      [void]$out.AppendLine("},")
    }
  }
  [void]$out.AppendLine("}")
  [void]$out.AppendLine("};")
  Write-Output "книга $id собрана"
}
[void]$out.AppendLine("})(typeof window !== 'undefined' ? window : globalThis);")
[IO.File]::WriteAllText((Join-Path $root "books.js"), $out.ToString(), $utf8)
Write-Output "записано: content/books/books.js"
