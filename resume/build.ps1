# Rebuilds public/babar-ali-resume.pdf from resume.html using Microsoft Edge.
$edge = "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe"
$source = ([Uri](Join-Path $PSScriptRoot 'resume.html')).AbsoluteUri
$output = Join-Path (Split-Path $PSScriptRoot) 'public\babar-ali-resume.pdf'
$userData = Join-Path $env:TEMP 'resume-pdf-build'
$flags = '--headless', '--disable-gpu', "--user-data-dir=`"$userData`"", '--no-pdf-header-footer',
  '--virtual-time-budget=10000', "--print-to-pdf=`"$output`"", "`"$source`""
$started = Get-Date
Start-Process $edge -ArgumentList $flags -Wait
if (-not (Test-Path $output) -or (Get-Item $output).LastWriteTime -lt $started) { throw 'The PDF was not written.' }
Write-Output "Wrote $output"
