try {
    Write-Host "Registering..."
    $reg = Invoke-RestMethod -Method Post -Uri "http://localhost:3000/api/v1/auth/register" -ContentType "application/json" -Body '{"username":"admin2","password":"Password123!","email":"admin2@example.com"}'
    $reg | ConvertTo-Json
} catch {
    Write-Host "Registration failed (maybe user exists)"
    $_.Exception.Message
}

try {
    Write-Host "Logging in..."
    $login = Invoke-RestMethod -Method Post -Uri "http://localhost:3000/api/v1/auth/login" -ContentType "application/json" -Body '{"username":"admin2","password":"Password123!"}'
    $login | ConvertTo-Json
    $token = $login.token

    Write-Host "Getting profile (/me)..."
    $headers = @{ Authorization = "Bearer $token" }
    $me = Invoke-RestMethod -Method Get -Uri "http://localhost:3000/api/v1/auth/me" -Headers $headers
    $me | ConvertTo-Json

    Write-Host "Changing password..."
    $body = @{ oldpassword = "Password123!"; newpassword = "NewPassword123!" } | ConvertTo-Json
    $change = Invoke-RestMethod -Method Post -Uri "http://localhost:3000/api/v1/auth/changepassword" -Headers $headers -ContentType "application/json" -Body $body
    $change | ConvertTo-Json
} catch {
    Write-Host "Login or subsequent steps failed"
    $_.Exception.Message
}
