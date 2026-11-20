param(
    [string]$InputPath = "nopcommerce-environment\db\nop.bak.enc",
    [string]$OutputPath = "nopcommerce-environment\db\nop.bak"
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
    throw "Encrypted backup file not found."
}
if (Test-Path -LiteralPath $OutputPath) {
    throw "Output file already exists. Refusing to overwrite."
}

$data = [IO.File]::ReadAllBytes((Resolve-Path $InputPath).Path)

if ($data.Length -lt 72) {
    throw "Encrypted file is too small or invalid."
}

$header = [Text.Encoding]::ASCII.GetString($data, 0, 8)
if ($header -ne "NPBAK001") {
    throw "Invalid encrypted backup format."
}

$prefixLength = $data.Length - 32
$prefix = New-Object byte[] $prefixLength
[Array]::Copy($data, 0, $prefix, 0, $prefixLength)

$storedSignature = New-Object byte[] 32
[Array]::Copy($data, $prefixLength, $storedSignature, 0, 32)

$hmac = New-Object Security.Cryptography.HMACSHA256 (,$key[32..63])
$expectedSignature = $hmac.ComputeHash($prefix)

$difference = 0
for ($i = 0; $i -lt 32; $i++) {
    $difference = $difference -bor ($storedSignature[$i] -bxor $expectedSignature[$i])
}

$hmac.Dispose()

if ($difference -ne 0) {
    throw "Backup integrity verification failed. No output was written."
}

$iv = New-Object byte[] 16
[Array]::Copy($data, 8, $iv, 0, 16)

$cipherLength = $prefixLength - 24
$ciphertext = New-Object byte[] $cipherLength
[Array]::Copy($data, 24, $ciphertext, 0, $cipherLength)

$aes = [Security.Cryptography.Aes]::Create()
$aes.KeySize = 256
$aes.BlockSize = 128
$aes.Mode = [Security.Cryptography.CipherMode]::CBC
$aes.Padding = [Security.Cryptography.PaddingMode]::PKCS7
$aes.Key = $key[0..31]
$aes.IV = $iv

$decryptor = $aes.CreateDecryptor()
$plaintext = $decryptor.TransformFinalBlock($ciphertext, 0, $ciphertext.Length)

[IO.File]::WriteAllBytes($OutputPath, $plaintext)

$aes.Dispose()
$decryptor.Dispose()

Write-Output "Backup integrity verified and decryption completed."
Write-Output "Output size: $([math]::Round($plaintext.Length / 1MB, 2)) MB"
