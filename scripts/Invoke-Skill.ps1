<#
.SYNOPSIS
PowerShell runner for standalone skill repository vn-thu-tuc-ly-lich-tu-phap-vneid.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/vn-thu-tuc-ly-lich-tu-phap-vneid'
)

$ErrorActionPreference = 'Stop'
$SkillId = '513'
$SkillSlug = 'vn-thu-tuc-ly-lich-tu-phap-vneid'
$RepoUrl = 'https://github.com/vbc-official/vn-thu-tuc-ly-lich-tu-phap-vneid.git'

$RequiredInputs = @(
    @{ Field = 'Loại phiếu cần xin'; Detail = 'Phiếu Lý lịch tư pháp số 1 hoặc Phiếu Lý lịch tư pháp số 2.' },
    @{ Field = 'Thông tin cư trú'; Detail = 'Địa chỉ thường trú hiện tại và lịch sử nơi cư trú từ đủ 14 tuổi.' }
)
$Checklist = @(
    'Chọn đúng loại Phiếu số 1 hoặc số 2',
    'Hoàn tất kê khai VNeID, thanh toán lệ phí và lưu mã hồ sơ'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Hướng dẫn Thủ tục Xin Cấp Phiếu Lý lịch Tư pháp Trực tuyến qua VNeID và Dịch vụ công'
            Category = 'Văn bản Hành chính NĐ 30/2020, Hợp đồng & Thủ tục Hành chính'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
