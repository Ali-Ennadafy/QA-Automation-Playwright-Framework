param(
    [string]$InputPath = "nopcommerce-environment\db\nop.bak",
    [string]$OutputPath = "nopcommerce-environment\db\nop.bak.enc"
)

$ErrorActionPreference = "Stop"

$keyText = $env:BACKUP_ENCRYPTION_KEY
if ([string]::IsNullOrWhiteSpace($keyText)) {
    throw "BACKUP_ENCRYPTION_KEY environment variable is missing."
}

$key = [Convert]::FromBase64String($keyText)
if ($key.Length -ne 64) {
    throw "Encryption key must contain exactly 64 bytes."
}

if (!(Test-Path -LiteralPath $InputPath)) {
    throw "Input backup file not found."
}
if (Test-Path -LiteralPath $OutputPath) {
    throw "Output file already exists. Refusing to overwrite."
}

$source = [IO.File]::ReadAllBytes((Resolve-Path $InputPath).Path)

$aes = [Security.Cryptography.Aes]::Create()
$aes.KeySize = 256
$aes.BlockSize = 128
$aes.Mode = [Security.Cryptography.CipherMode]::CBC
$aes.Padding = [Security.Cryptography.PaddingMode]::PKCS7

$aes.Key = $key[0..31]
$aes.GenerateIV()

$encryptor = $aes.CreateEncryptor()
$ciphertext = $encryptor.TransformFinalBlock($source, 0, $source.Length)

$header = [Text.Encoding]::ASCII.GetBytes("NPBAK001")
$prefix = $header + $aes.IV + $ciphertext

$hmac = New-Object Security.Cryptography.HMACSHA256 (,$key[32..63])
$signature = $hmac.ComputeHash($prefix)

$result = $prefix + $signature

[IO.File]::WriteAllBytes($OutputPath, $result)

$aes.Dispose()
$encryptor.Dispose()
$hmac.Dispose()

Write-Output "Encrypted backup created successfully."
Write-Output "Output size: $([math]::Round($result.Length / 1MB, 2)) MB"
