<#
.SYNOPSIS
  Atualiza o projeto a partir de um zip exportado do Google AI Studio,
  preservando os arquivos de deploy da Vercel.

.DESCRIPTION
  O zip do AI Studio nao contem as adaptacoes de producao (pasta api/,
  vercel.json, server.ts refatorado, README). Extrair por cima apagaria
  tudo isso e quebraria o Assistente de IA em producao.

  Este script substitui apenas o codigo da aplicacao e mantem intactos
  os arquivos de infraestrutura. Ele NAO faz commit nem push: ao final,
  revise com "git diff" antes de subir.

.PARAMETER Zip
  Caminho do zip baixado do AI Studio.

.EXAMPLE
  .\scripts\atualizar-do-zip.ps1 -Zip "$env:USERPROFILE\Downloads\alta-performance.zip"
#>

[CmdletBinding()]
param(
  [Parameter(Mandatory = $true)]
  [string]$Zip
)

$ErrorActionPreference = 'Stop'

# Caminhos vindos do zip que substituem o que esta no repositorio.
$conteudo = @(
  'src',
  'public',
  'assets',
  'index.html',
  'metadata.json',
  'vite.config.ts',
  'tsconfig.json',
  'bun.lock',
  '.env.example'
)

# Caminhos que o zip NUNCA pode sobrescrever.
$protegidos = @(
  'api',
  'vercel.json',
  'server.ts',
  'README.md',
  '.gitignore',
  'package-lock.json',
  'scripts',
  '.git'
)

$raiz = Split-Path -Parent $PSScriptRoot
if (-not (Test-Path (Join-Path $raiz '.git'))) {
  throw "Nao encontrei um repositorio git em $raiz"
}
if (-not (Test-Path $Zip)) {
  throw "Zip nao encontrado: $Zip"
}

Write-Host "Repositorio: $raiz"
Write-Host "Zip:         $Zip`n"

# 1. Exige arvore limpa, para que o diff final mostre so o que o zip mudou.
$pendente = git -C $raiz status --porcelain
if ($pendente) {
  Write-Host "Ha alteracoes nao commitadas no repositorio:" -ForegroundColor Yellow
  $pendente | ForEach-Object { Write-Host "  $_" }
  throw "Commite ou descarte essas alteracoes antes de rodar o script."
}

# 2. Extrai o zip para uma pasta temporaria.
$temp = Join-Path ([System.IO.Path]::GetTempPath()) ("aistudio-" + [guid]::NewGuid().ToString('N').Substring(0, 8))
New-Item -ItemType Directory -Path $temp | Out-Null
try {
  Expand-Archive -Path $Zip -DestinationPath $temp -Force

  # Alguns zips vem com uma pasta raiz unica; entra nela se for o caso.
  $itens = Get-ChildItem $temp
  if ($itens.Count -eq 1 -and $itens[0].PSIsContainer -and -not (Test-Path (Join-Path $temp 'package.json'))) {
    $temp = $itens[0].FullName
  }

  if (-not (Test-Path (Join-Path $temp 'package.json'))) {
    throw "O zip nao parece ser um projeto do AI Studio (package.json nao encontrado)."
  }

  # 3. Avisa se o zip trouxe algo que colidiria com arquivo protegido.
  foreach ($p in $protegidos) {
    $noZip = Join-Path $temp $p
    if (Test-Path $noZip) {
      Write-Host "AVISO: o zip contem '$p', que sera IGNORADO para preservar a configuracao de deploy." -ForegroundColor Yellow
    }
  }

  # 4. Guarda o server.ts do zip para inspecao manual, caso o AI Studio
  #    tenha criado rotas novas de API que precisem ser portadas para api/.
  $serverNoZip = Join-Path $temp 'server.ts'
  if (Test-Path $serverNoZip) {
    $copia = Join-Path $raiz 'server.aistudio.novo.ts'
    Copy-Item $serverNoZip $copia -Force
    Write-Host "server.ts do zip salvo em 'server.aistudio.novo.ts' para conferencia." -ForegroundColor Cyan
    Write-Host "  Se ele tiver rotas de API novas, porte-as para api/_lib/aiHandlers.ts e apague o arquivo.`n"
  }

  # 5. Substitui o conteudo da aplicacao.
  foreach ($item in $conteudo) {
    $origem = Join-Path $temp $item
    $destino = Join-Path $raiz $item
    if (-not (Test-Path $origem)) {
      Write-Host "  (ausente no zip, mantido) $item" -ForegroundColor DarkGray
      continue
    }
    if (Test-Path $destino) { Remove-Item $destino -Recurse -Force }
    Copy-Item $origem $destino -Recurse -Force
    Write-Host "  atualizado: $item" -ForegroundColor Green
  }

  # 6. Mescla o package.json: pega o do zip (para novas dependencias) e
  #    reaplica nome, versao e as dependencias de deploy.
  #    Feito via Node para preservar a formatacao padrao de JSON --
  #    o ConvertTo-Json do PowerShell 5.1 gera indentacao fora do padrao.
  $pkgRepoPath = Join-Path $raiz 'package.json'
  $pkgZipPath = Join-Path $temp 'package.json'

  $mergeScript = @'
const fs = require('fs');
const [repoPath, zipPath] = process.argv.slice(2);
const repo = JSON.parse(fs.readFileSync(repoPath, 'utf8'));
const novo = JSON.parse(fs.readFileSync(zipPath, 'utf8'));

novo.name = repo.name;
novo.version = repo.version;

for (const dep of ['@vercel/node']) {
  const valor = repo.devDependencies && repo.devDependencies[dep];
  if (valor) {
    novo.devDependencies = novo.devDependencies || {};
    novo.devDependencies[dep] = valor;
  }
}

fs.writeFileSync(repoPath, JSON.stringify(novo, null, 2) + '\n');
'@

  $mergeFile = Join-Path ([System.IO.Path]::GetTempPath()) ("merge-pkg-" + [guid]::NewGuid().ToString('N').Substring(0, 8) + ".cjs")
  Set-Content -Path $mergeFile -Value $mergeScript -Encoding utf8
  try {
    & node $mergeFile $pkgRepoPath $pkgZipPath
    if ($LASTEXITCODE -ne 0) { throw "Falha ao mesclar o package.json." }
  } finally {
    Remove-Item $mergeFile -Force -ErrorAction SilentlyContinue
  }
  Write-Host "  atualizado: package.json (nome, versao e @vercel/node preservados)" -ForegroundColor Green
}
finally {
  $limpar = Split-Path -Parent $temp
  if ($limpar -like "*aistudio-*") { $temp = $limpar }
  Remove-Item $temp -Recurse -Force -ErrorAction SilentlyContinue
}

Write-Host "`nPronto. Proximos passos:`n"
Write-Host "  npm install        # se o zip trouxe dependencias novas"
Write-Host "  npm run lint       # checagem de tipos"
Write-Host "  npx vite build     # confirma que o build passa"
Write-Host "  git diff           # revise antes de subir"
Write-Host "  git add -A; git commit -m 'sua mensagem'; git push`n"
Write-Host "A Vercel redeploya sozinha apos o push." -ForegroundColor Cyan
