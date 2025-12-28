param(
    [int]$Port = 8000
)

Write-Output "Serving files from: $((Get-Location).Path) on http://localhost:$Port/"

$listener = New-Object System.Net.HttpListener
$prefix = "http://localhost:$Port/"
$listener.Prefixes.Add($prefix)
$listener.Start()
Write-Output "Server started. Press Ctrl+C to stop."

try {
    while ($true) {
        $ctx = $listener.GetContext()
        $req = $ctx.Request
        $path = $req.Url.AbsolutePath.TrimStart('/')
        if ([string]::IsNullOrEmpty($path)) { $path = 'index.html' }
        $file = Join-Path (Get-Location) $path
        if (Test-Path $file) {
            $bytes = [System.IO.File]::ReadAllBytes($file)
            $mime = 'application/octet-stream'
            switch -Regex ($file) {
                '\.html$' { $mime='text/html' }
                '\.css$'  { $mime='text/css' }
                '\.js$'   { $mime='application/javascript' }
                '\.png$'  { $mime='image/png' }
                '\.jpe?g$'{ $mime='image/jpeg' }
                '\.gif$'  { $mime='image/gif' }
                '\.mp3$'  { $mime='audio/mpeg' }
            }
            $ctx.Response.ContentType = $mime
            $ctx.Response.ContentLength64 = $bytes.Length
            $ctx.Response.OutputStream.Write($bytes,0,$bytes.Length)
            $ctx.Response.Close()
        } else {
            $ctx.Response.StatusCode = 404
            $msg = [System.Text.Encoding]::UTF8.GetBytes('404 Not Found')
            $ctx.Response.OutputStream.Write($msg,0,$msg.Length)
            $ctx.Response.Close()
        }
    }
} finally {
    $listener.Stop()
    $listener.Close()
}
