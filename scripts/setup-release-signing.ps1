$ErrorActionPreference = "Stop"

$repositoryRoot = Split-Path -Parent $PSScriptRoot
$releaseDirectory = Join-Path $repositoryRoot ".release"
$keystorePath = Join-Path $releaseDirectory "ghar-energy-tools-upload.jks"
$propertiesPath = Join-Path $releaseDirectory "signing.properties"

if ((Test-Path -LiteralPath $keystorePath) -or (Test-Path -LiteralPath $propertiesPath)) {
  throw "Release signing files already exist. Back them up and remove them manually only if you intend to replace the signing identity."
}

New-Item -ItemType Directory -Path $releaseDirectory | Out-Null

function New-SigningSecret {
  $bytes = New-Object byte[] 32
  $generator = [System.Security.Cryptography.RandomNumberGenerator]::Create()
  try {
    $generator.GetBytes($bytes)
  }
  finally {
    $generator.Dispose()
  }
  return [Convert]::ToBase64String($bytes).Replace("+", "-").Replace("/", "_").TrimEnd("=")
}

$storePassword = New-SigningSecret
$keyPassword = New-SigningSecret
$keyAlias = "ghar-energy-upload"

$keytool = Get-Command keytool.exe -ErrorAction Stop
& $keytool.Source `
  -genkeypair `
  -v `
  -keystore $keystorePath `
  -storepass $storePassword `
  -alias $keyAlias `
  -keypass $keyPassword `
  -keyalg RSA `
  -keysize 2048 `
  -validity 10000 `
  -dname "CN=Ghar Energy Tools, OU=Mobile, O=Ghar Energy Tools, C=IN"

if ($LASTEXITCODE -ne 0) {
  throw "keytool failed to create the release signing key."
}

@"
storeFile=$($keystorePath.Replace("\", "/"))
storePassword=$storePassword
keyAlias=$keyAlias
keyPassword=$keyPassword
"@ | Set-Content -LiteralPath $propertiesPath -Encoding ascii

$keystoreBase64 = [Convert]::ToBase64String(
  [System.IO.File]::ReadAllBytes($keystorePath)
)

gh secret set ANDROID_KEYSTORE_BASE64 --body $keystoreBase64
gh secret set ANDROID_KEYSTORE_PASSWORD --body $storePassword
gh secret set ANDROID_KEY_ALIAS --body $keyAlias
gh secret set ANDROID_KEY_PASSWORD --body $keyPassword

Write-Host "Release signing is ready."
Write-Host "Back up this directory securely before publishing updates:"
Write-Host $releaseDirectory
