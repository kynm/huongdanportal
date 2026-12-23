$env:NODE_PATH="$HOME/AppData/Local/npm-cache/_npx/0f94ee7615faf582/node_modules"
$env:CHROME=(Get-ChildItem $HOME/.cache/puppeteer/chrome-headless-shell -Recurse -Filter chrome-headless-shell.exe)[0].FullName
node build/test.cjs
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
node build/test-services.cjs
exit $LASTEXITCODE
