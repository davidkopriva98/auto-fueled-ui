[CmdletBinding()]
param(
	[string]$AvdName = 'Pixel_6_Pro',
	[int]$FrontendPort = 4200,
	[int]$BackendPort = 80,
	[switch]$Cold,
	[switch]$SkipBrowser
)

$ErrorActionPreference = 'Stop'

function Assert-CommandExists {
	param([string]$Name)
	if (-not (Get-Command $Name -ErrorAction SilentlyContinue)) {
		throw "Required command '$Name' was not found on PATH."
	}
}

Assert-CommandExists 'android'
Assert-CommandExists 'adb'

$runningEmulators = @(
	& adb devices |
		Select-String -Pattern '^(emulator-\d+)\s+device$' |
		ForEach-Object { $_.Matches[0].Groups[1].Value }
)

if ($runningEmulators.Count -eq 0) {
	Write-Host "Starting Android emulator '$AvdName'..." -ForegroundColor Cyan
	$startArgs = @('emulator', 'start')
	if ($Cold) {
		$startArgs += '--cold'
	}
	$startArgs += $AvdName

	& android @startArgs
	if ($LASTEXITCODE -ne 0) {
		throw "Failed to start emulator '$AvdName' (exit code $LASTEXITCODE)."
	}

	& adb wait-for-device
	$runningEmulators = @(
		& adb devices |
			Select-String -Pattern '^(emulator-\d+)\s+device$' |
			ForEach-Object { $_.Matches[0].Groups[1].Value }
	)
} else {
	Write-Host "Using already running emulator: $($runningEmulators[0])" -ForegroundColor Yellow
}

if ($runningEmulators.Count -eq 0) {
	throw 'No running Android emulator detected via adb.'
}

$serial = $runningEmulators[0]

Write-Host "Waiting for Android boot to complete on $serial..." -ForegroundColor Cyan
while ((& adb -s $serial shell getprop sys.boot_completed).Trim() -ne '1') {
	Start-Sleep -Seconds 1
}

Write-Host "Setting up adb reverse port forwarding on $serial (frontend: $FrontendPort, backend: $BackendPort)..." -ForegroundColor Cyan
& adb -s $serial reverse "tcp:$FrontendPort" "tcp:$FrontendPort"
if ($LASTEXITCODE -ne 0) {
	throw "Failed to reverse port $FrontendPort."
}

if ($BackendPort -gt 0) {
	if ($BackendPort -lt 1024) {
		Write-Host "Port $BackendPort is privileged on Android (< 1024); trying 'adb root'..." -ForegroundColor Yellow
		$rootOutput = (& adb -s $serial root 2>&1) -join "`n"
		if ($LASTEXITCODE -eq 0 -and $rootOutput -notmatch 'cannot run as root') {
			& adb -s $serial wait-for-device
		}
	}

	& adb -s $serial reverse "tcp:$BackendPort" "tcp:$BackendPort" 2>&1 | Out-Null
	if ($LASTEXITCODE -ne 0) {
		Write-Warning "Could not reverse privileged port $BackendPort on '$serial' (Android blocks non-root binding to ports < 1024 on Google Play images). Frontend port $FrontendPort is forwarded."
	}
}

if (-not $SkipBrowser) {
	$url = "http://localhost:$FrontendPort"
	Write-Host "Opening $url on $serial..." -ForegroundColor Green
	& adb -s $serial shell am start -a android.intent.action.VIEW -d $url | Out-Null
}

Write-Host "Ready! Emulator '$serial' is forwarding localhost:$FrontendPort and localhost:$BackendPort." -ForegroundColor Green
