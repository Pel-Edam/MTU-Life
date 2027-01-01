# ---------------------------------------------------------------
#  Deploy Game.ps1  -  publishes MTU Life to Netlify
#  https://mtu-life.netlify.app
#
#  Put this file inside the "MTU Life" folder (next to game.js)
#  and run it. It rebuilds the clean deploy folder, asks you to
#  confirm, then publishes. Nothing goes live before you type Y.
# ---------------------------------------------------------------

$ErrorActionPreference = 'Stop'

$siteId   = '674a0810-7838-48a4-a538-9aeb8f7168cb'
$liveUrl  = 'https://mtu-life.netlify.app'
$root     = $PSScriptRoot
$deployDir = Join-Path $root 'deploy'

Write-Host ''
Write-Host '  ============================================' -ForegroundColor Green
Write-Host '   MTU LIFE  ->  NETLIFY' -ForegroundColor Green
Write-Host "   $liveUrl" -ForegroundColor DarkGray
Write-Host '  ============================================' -ForegroundColor Green
Write-Host ''

# --- 1. Make sure we are standing in the game folder --------------
$needed = @('index.html', 'game.js', 'libs\three.min.js')
foreach ($f in $needed) {
  if (-not (Test-Path (Join-Path $root $f))) {
    Write-Host "   MISSING FILE: $f" -ForegroundColor Red
    Write-Host '   Copy this script into the "MTU Life" folder, next to game.js,' -ForegroundColor Red
    Write-Host '   then run it again.' -ForegroundColor Red
    Write-Host ''
    Read-Host 'Press Enter to close'
    exit 1
  }
}

# --- 2. Find the Netlify command line tool ------------------------
$netlifyExe = $null
$guess = Join-Path $env:APPDATA 'npm\netlify.cmd'
if (Test-Path $guess) {
  $netlifyExe = $guess
} else {
  $found = Get-Command netlify -ErrorAction SilentlyContinue
  if ($found) { $netlifyExe = $found.Source }
}
if (-not $netlifyExe) {
  Write-Host '   NETLIFY TOOL NOT FOUND.' -ForegroundColor Red
  Write-Host '   Install it once with:  npm install -g netlify-cli' -ForegroundColor Yellow
  Write-Host '   Then log in once with:  netlify login' -ForegroundColor Yellow
  Write-Host ''
  Read-Host 'Press Enter to close'
  exit 1
}

# --- 3. Rebuild the clean deploy folder ---------------------------
#      Only the 3 game files ship - no .test-shots, no stray files.
if (Test-Path $deployDir) { Remove-Item $deployDir -Recurse -Force }
New-Item -ItemType Directory -Path (Join-Path $deployDir 'libs') -Force | Out-Null
Copy-Item (Join-Path $root 'index.html')         (Join-Path $deployDir 'index.html')
Copy-Item (Join-Path $root 'game.js')            (Join-Path $deployDir 'game.js')
Copy-Item (Join-Path $root 'libs\three.min.js')  (Join-Path $deployDir 'libs\three.min.js')
Write-Host '   [ok] Prepared clean build folder (3 files)' -ForegroundColor DarkGray

# --- 4. Show what is about to go out ------------------------------
Write-Host ''
foreach ($f in (Get-ChildItem $deployDir -Recurse -File)) {
  $rel = $f.FullName.Substring($deployDir.Length + 1)
  Write-Host ("   {0,-24} {1,7:N0} KB" -f $rel, ($f.Length / 1KB))
}
Write-Host ''

# --- 5. Ask before publishing -------------------------------------
$answer = Read-Host '   Publish this to the LIVE site now? (type Y to go / anything else to cancel)'
if ($answer -notmatch '^\s*[Yy]') {
  Write-Host ''
  Write-Host '   Cancelled. Nothing was published - the live site is unchanged.' -ForegroundColor Yellow
  Write-Host ''
  Read-Host 'Press Enter to close'
  exit 0
}

# --- 6. Deploy ----------------------------------------------------
Write-Host ''
Write-Host '   Publishing to Netlify...' -ForegroundColor Cyan
Write-Host ''
Push-Location $root
& $netlifyExe deploy --prod --dir=deploy --site=$siteId
$exitCode = $LASTEXITCODE
Pop-Location

Write-Host ''
if ($exitCode -eq 0) {
  Write-Host '   [ok] Deploy finished.' -ForegroundColor Green
  try {
    $check = Invoke-WebRequest -Uri "$liveUrl/game.js" -Method Head -UseBasicParsing -TimeoutSec 20
    if ($check.StatusCode -eq 200) {
      Write-Host "   [ok] Confirmed live: $liveUrl" -ForegroundColor Green
    } else {
      Write-Host "   Site returned status $($check.StatusCode) - give it a minute and refresh." -ForegroundColor Yellow
    }
  } catch {
    Write-Host "   Could not verify automatically. Open $liveUrl to check." -ForegroundColor Yellow
  }
  Write-Host ''
  Read-Host 'Press Enter to open the live game'
  Start-Process $liveUrl
} else {
  Write-Host "   NETLIFY REPORTED AN ERROR (exit code $exitCode)." -ForegroundColor Red
  Write-Host '   Common cause: you were logged out. Fix it by running:' -ForegroundColor Yellow
  Write-Host "     & `"$netlifyExe`" login" -ForegroundColor White
  Write-Host '   Then run this script again.' -ForegroundColor Yellow
  Write-Host ''
  Read-Host 'Press Enter to close'
}
