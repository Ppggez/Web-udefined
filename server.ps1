<#
  Udefined Tech Academy — Local web server
  เปิดเว็บไซต์ในโฟลเดอร์ website_blog ที่ http://localhost:8080
  ไม่ต้องติดตั้งโปรแกรมเพิ่ม (ใช้ PowerShell ที่มากับ Windows)

  วิธีใช้:  ดับเบิลคลิก start-server.bat
     หรือ:  powershell -ExecutionPolicy Bypass -File server.ps1 [-Port 8080] [-NoBrowser]
  หยุดเซิร์ฟเวอร์: กด Ctrl+C ในหน้าต่างนี้
#>
param(
  [int]$Port = 8080,
  [switch]$NoBrowser
)

$ErrorActionPreference = 'Stop'
$root = [IO.Path]::GetFullPath((Join-Path $PSScriptRoot 'website_blog'))
if (-not (Test-Path (Join-Path $root 'index.html'))) {
  Write-Host "ไม่พบ website_blog\index.html ข้าง server.ps1" -ForegroundColor Red
  exit 1
}

$mime = @{
  '.html' = 'text/html; charset=utf-8'; '.htm' = 'text/html; charset=utf-8'
  '.css'  = 'text/css; charset=utf-8';  '.js'  = 'text/javascript; charset=utf-8'
  '.json' = 'application/json; charset=utf-8'; '.txt' = 'text/plain; charset=utf-8'
  '.jpg'  = 'image/jpeg'; '.jpeg' = 'image/jpeg'; '.png' = 'image/png'
  '.gif'  = 'image/gif';  '.svg'  = 'image/svg+xml'; '.webp' = 'image/webp'
  '.ico'  = 'image/x-icon'; '.pdf' = 'application/pdf'
  '.woff' = 'font/woff'; '.woff2' = 'font/woff2'
}

$prefix = "http://localhost:$Port/"
$listener = New-Object Net.HttpListener
$listener.Prefixes.Add($prefix)
try {
  $listener.Start()
} catch {
  Write-Host "เปิดพอร์ต $Port ไม่ได้ (อาจมีโปรแกรมอื่นใช้อยู่): $($_.Exception.Message)" -ForegroundColor Red
  exit 1
}

Write-Host ""
Write-Host "  Udefined Tech Academy" -ForegroundColor Cyan
Write-Host "  เว็บไซต์พร้อมใช้งานที่  $prefix" -ForegroundColor Green
Write-Host "  โฟลเดอร์: $root"
Write-Host "  กด Ctrl+C เพื่อหยุด"
Write-Host ""

if (-not $NoBrowser) { Start-Process $prefix }

try {
  while ($listener.IsListening) {
    $ctx = $listener.GetContext()
    $req = $ctx.Request
    $res = $ctx.Response
    $status = 200
    try {
      $rel = [Uri]::UnescapeDataString($req.Url.AbsolutePath).TrimStart('/')
      if ($rel -eq '' -or $rel.EndsWith('/')) { $rel += 'index.html' }
      $file = [IO.Path]::GetFullPath((Join-Path $root $rel))

      # กันการเข้าถึงไฟล์นอกโฟลเดอร์เว็บ
      if (-not $file.StartsWith($root, [StringComparison]::OrdinalIgnoreCase)) {
        $status = 403
      } elseif (-not (Test-Path -LiteralPath $file -PathType Leaf)) {
        $status = 404
      }

      if ($status -eq 200) {
        $ext = [IO.Path]::GetExtension($file).ToLower()
        $res.ContentType = if ($mime[$ext]) { $mime[$ext] } else { 'application/octet-stream' }
        $res.Headers['Cache-Control'] = 'no-cache'
        $bytes = [IO.File]::ReadAllBytes($file)
        $res.ContentLength64 = $bytes.Length
        if ($req.HttpMethod -ne 'HEAD') { $res.OutputStream.Write($bytes, 0, $bytes.Length) }
      } else {
        $msg = [Text.Encoding]::UTF8.GetBytes("$status - ไม่พบหน้า: /$rel")
        $res.StatusCode = $status
        $res.ContentType = 'text/plain; charset=utf-8'
        $res.ContentLength64 = $msg.Length
        $res.OutputStream.Write($msg, 0, $msg.Length)
      }
    } catch {
      $status = 500
      try { $res.StatusCode = 500 } catch {}
    } finally {
      $res.OutputStream.Close()
    }
    $color = if ($status -eq 200) { 'DarkGray' } else { 'Yellow' }
    Write-Host ("{0:HH:mm:ss}  {1}  {2}" -f (Get-Date), $status, $req.Url.PathAndQuery) -ForegroundColor $color
  }
} finally {
  $listener.Stop()
  $listener.Close()
}
