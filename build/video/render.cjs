const {createCanvas,loadImage}=require('@napi-rs/canvas'),fs=require('fs'),cp=require('child_process'),ff=require('@ffmpeg-installer/ffmpeg').path
const out='../../videos/'
fs.mkdirSync(out,{recursive:true})
const time=t=>new Date(t*1000).toISOString().slice(14,19)
async function render(){
let sheet=createCanvas(1200,8*169),j=0,md='# Hướng dẫn sử dụng vnPortal theo vai trò\n\nẢnh minh họa từ tài liệu vnPortal 4.0.0. Với các vai trò nội bộ, đăng nhập trang quản trị của đơn vị bằng tài khoản đã được cấp quyền trước khi thực hành.\n'
for(let [id,role,topic,steps] of require('./lessons.cjs')){
if(id==='y-te')continue
let files=[],t=0
md+='\n## '+role+' — '+topic+'\n\n[Xem video]('+id+'.mp4)\n\n| Thời gian | Cảnh và thao tác | Lời thuyết minh |\n|---|---|---|\n'
for(let [i,[title,line,n,a,b,w,h,l,u,r,d]] of steps.entries()){
let name=id+i,c=createCanvas(1280,720),x=c.getContext('2d')
const fill=(color,...args)=>{x.fillStyle=color;x.fillRect(...args)}
function label(s,X,Y,size,color='white',weight='bold'){x.fillStyle=color;x.font=weight+' '+size+'px Arial';x.fillText(s,X,Y)}
fill('#eef4fc',0,0,1280,720)
fill('#102e56',0,0,1280,66)
label('vnPortal',42,44,30);label(role+'   /   '+topic,215,42,23,'#d1eaff','normal')
label('0'+(i+1)+'   /   0'+steps.length,1112,43,23)
label(title,43,127,38,'#103869')
let p=await loadImage('../../media/image'+n+(n===115?'.jpeg':'.png'))
let s=Math.min(1168/w,373/h,2),left=(1280-w*s)/2,top=353-h*s/2
fill('#ffffff',36,152,1208,402)
x.drawImage(p,a,b,w,h,left,top,w*s,h*s)
if(n===6){x.save();x.beginPath();x.rect(left,top,w*s,h*s);x.clip();for(let [m,k,z] of [[181,105,170],[656,129,407]])fill('#e5edf8',left+(m-a)*s,top+(k-b)*s,z*s,240*s);x.restore()}
if(n===6&&i===1)['Nguyễn Minh An','minhan.btv','••••••••••••','minhan@example.org'].forEach((v,k)=>label(v,449,282+k*44,21,'#24466e','normal'))
x.strokeStyle='#f07213';x.lineWidth=4;x.strokeRect(left+(l-a)*s,top+(u-b)*s,r*s,d*s)
fill('#102e56',0,572,1280,148)
let rows=[''];x.font='26px Arial'
for(let word of line.split(' ')){if(x.measureText(rows.at(-1)+' '+word).width>1180)rows.push('');rows[rows.length-1]=(rows.at(-1)+' '+word).trim()}
if(rows.length>3)throw Error(name)
rows.forEach((row,k)=>label(row,46,651+(k-(rows.length-1)/2)*36,26,'white','normal'))
fill('#2ed5c2',0,712,1280*(i+1)/steps.length,8)
sheet.getContext('2d').drawImage(c,j%4*300,Math.floor(j/4)*169,300,169);j++
fs.writeFileSync(name+'.png',c.toBuffer('image/png'))
if(process.argv[2])continue
let duration=Math.max(Math.ceil(fs.statSync(name+'.wav').size/44100+1),Math.ceil(line.split(' ').length/3.5))
md+='| '+time(t)+' – '+time(t+duration)+' | '+title+' | '+line+' |\n';t+=duration
cp.execFileSync(ff,['-loglevel','error','-y','-loop','1','-framerate','10','-i',name+'.png','-i',name+'.wav','-vf',"drawbox=x=0:y=0:w=iw:h=4:color=0x2ed5c2:t=fill",'-af','adelay=350|350,apad','-t',String(duration),'-c:v','libx264','-preset','veryfast','-crf','16','-pix_fmt','yuv420p','-c:a','aac','-b:a','96k',name+'.mp4'])
files.push("file '"+name+".mp4'")
}
if(!process.argv[2]){
fs.writeFileSync('list.txt',files.join('\n'))
cp.execFileSync(ff,['-loglevel','error','-y','-f','concat','-i','list.txt','-c','copy','-movflags','+faststart',out+id+'.mp4'])
console.log(id,t)
}}
fs.writeFileSync('sheet.jpg',sheet.toBuffer('image/jpeg',92))
if(!process.argv[2])fs.writeFileSync(out+'kich-ban.md',md)
}render()

