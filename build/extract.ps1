$zip=[IO.Compression.ZipFile]::OpenRead((Get-ChildItem *.docx)[0].FullName)
function Read-Part($name){$s=[IO.StreamReader]::new($zip.GetEntry($name).Open());[xml]$s.ReadToEnd();$s.Dispose()}
$doc=Read-Part 'word/document.xml'
$p=$doc.document.body.p
$rels=(Read-Part 'word/_rels/document.xml.rels').Relationships.Relationship
$map=@{}
foreach($r in $rels){if($r.Target -like 'media/*'){
$map[$r.Id]=$r.Target
[io.compression.zipfileextensions]::ExtractToFile($zip.GetEntry("word/"+$r.Target),[io.path]::GetFullPath($r.Target),$true)
}}
$out=for($i=235;$i -lt $p.Count;$i++){
 $para=$p[$i]
 $parts=foreach($n in $para.SelectNodes('.//*[local-name()="t" or local-name()="blip" or local-name()="imagedata"]')){
 if($n.LocalName -eq 't'){if(!$n.SelectSingleNode('ancestor::*[local-name()="txbxContent"]')){$n.InnerText}}
 else{$id=$n.GetAttribute('r:embed');if(!$id){$id=$n.GetAttribute('r:id')};if($id -and $map[$id]){"|$($map[$id])|"}}
 }
 ,@($i,[string]$para.pPr.pStyle.val,($parts -join ''))
}
ConvertTo-Json -InputObject $out -Compress | Set-Content build/raw.json
$zip.Dispose()

