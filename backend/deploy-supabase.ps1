<#
  deploy-supabase.ps1
  Usage: run this locally after you've installed the Supabase CLI and run `supabase login`.
  The script will:
    - link the CLI to the provided Project ID (default is the one you gave)
    - prompt for Service Role Key and Stripe keys (you can leave blank to add later in Dashboard)
    - set secrets in Supabase
    - deploy the Edge Functions `checkout` and `webhook`

  Security note: this script runs on your machine and will send secrets to Supabase via the CLI.
  Do NOT paste secrets into public places.
#>

param(
  [string]$ProjectRef = 'eapbopwcdhmvssduvaxb'
)

function Read-Secret($prompt) {
  $s = Read-Host -AsSecureString "$prompt (input hidden, Enter to skip)"
  if ($s.Length -eq 0) { return '' }
  $bstr = [System.Runtime.InteropServices.Marshal]::SecureStringToBSTR($s)
  try { [System.Runtime.InteropServices.Marshal]::PtrToStringAuto($bstr) }
  finally { [System.Runtime.InteropServices.Marshal]::ZeroFreeBSTR($bstr) }
}

Write-Host "Checking for Supabase CLI..."
if (-not (Get-Command supabase -ErrorAction SilentlyContinue)) {
  Write-Host "Supabase CLI not found. Install with: npm install -g supabase" -ForegroundColor Yellow
  exit 1
}

Write-Host "Linking CLI to project: $ProjectRef"
supabase link --project-ref $ProjectRef

Write-Host "You will be prompted to paste sensitive keys. Keep them private."
$serviceRole = Read-Secret "Enter SUPABASE_SERVICE_ROLE_KEY"
$supabaseUrl = Read-Host "Enter SUPABASE_URL (or press Enter to use https://$ProjectRef.supabase.co)"
if ([string]::IsNullOrWhiteSpace($supabaseUrl)) { $supabaseUrl = "https://$ProjectRef.supabase.co" }
$stripeKey = Read-Secret "Enter STRIPE_SECRET_KEY (sk_test_...)"
$stripeWebhook = Read-Secret "Enter STRIPE_WEBHOOK_SECRET (whsec_...), or leave blank to add later"

$pairs = @{
  SUPABASE_SERVICE_ROLE_KEY = $serviceRole
  SUPABASE_URL = $supabaseUrl
}
if (-not [string]::IsNullOrWhiteSpace($stripeKey)) { $pairs.STRIPE_SECRET_KEY = $stripeKey }
if (-not [string]::IsNullOrWhiteSpace($stripeWebhook)) { $pairs.STRIPE_WEBHOOK_SECRET = $stripeWebhook }

if ($pairs.Count -gt 0) {
  Write-Host "Setting Supabase secrets..."
  $cliArgs = $pairs.GetEnumerator() | ForEach-Object { "$($_.Key)='$($_.Value)'") } | Out-String
  # Build a safe command by passing each key separately
  $argsList = @()
  foreach ($kv in $pairs.GetEnumerator()) {
    if (-not [string]::IsNullOrWhiteSpace($kv.Value)) { $argsList += "$($kv.Key)=$($kv.Value)" }
  }
  if ($argsList.Count -gt 0) {
    supabase secrets set $argsList --project-ref $ProjectRef
  }
}

Write-Host "Deploying Edge Functions: checkout and webhook"
supabase functions deploy checkout --project-ref $ProjectRef
supabase functions deploy webhook --project-ref $ProjectRef

Write-Host "Deployment finished. Function URLs (example):"
Write-Host "https://$ProjectRef.functions.supabase.co/checkout"
Write-Host "https://$ProjectRef.functions.supabase.co/webhook"

Write-Host "Next steps: run SQL files in backend/supabase/init.sql and seed_products.sql via Supabase SQL editor, then create Stripe webhook pointing to the webhook URL and add its signing secret if not provided above."
