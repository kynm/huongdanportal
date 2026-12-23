$zip=[IO.Compression.ZipFile]::OpenRead((Get-ChildItem *.docx)[0].FullName)
function Read-Part($name){$s=[IO.StreamReader]::new($zip.GetEntry($name).Open());[xml]$s.ReadToEnd();$s.Dispose()}
$doc=Read-Part 'word/document.xml'
$p=$doc.document.body.p
$i=0
$lines=foreach($para in $p){
 "$i $($para.pPr.pStyle.val) "+(($para.SelectNodes('.//*[local-name()="t"]') | ForEach-Object {$_.InnerText}) -join '')
 $i++
}
$lines | Set-Content dump.txt
$zip.Entries | Where-Object FullName -like 'word/media/*' | Group-Object {[io.path]::GetExtension($_.Name)} | Select-Object Count,Name
$zip.Dispose()
