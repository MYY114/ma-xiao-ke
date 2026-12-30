$ErrorActionPreference = 'Stop'
Set-Location -LiteralPath $PSScriptRoot
New-Item -ItemType Directory -Force -Path signing | Out-Null
$seal = Join-Path $PSScriptRoot 'signing\island.protected'
if(!(Test-Path -LiteralPath $seal)) {
    $bytes=New-Object byte[] 36
    [Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($bytes)
    $secret=ConvertTo-SecureString -String ([Convert]::ToBase64String($bytes)) -AsPlainText -Force
    ConvertFrom-SecureString -SecureString $secret | Set-Content -LiteralPath $seal -Encoding Ascii
}
$secret=Get-Content -LiteralPath $seal | ConvertTo-SecureString
$env:ISLAND_STORE_PASS=([System.Net.NetworkCredential]::new('', $secret)).Password
try {
    & python -X utf8 package.py @args
    if ($LASTEXITCODE -ne 0) { throw 'APK packaging failed.' }
} finally { $env:ISLAND_STORE_PASS=$null }
