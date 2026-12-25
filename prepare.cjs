const fs=require('node:fs');
const mode=process.argv[2];
if(!['local','online'].includes(mode))throw Error('Pilih local atau online');
fs.cpSync('editions/'+mode,'www',{recursive:true});
fs.writeFileSync('capacitor.config.json',JSON.stringify({appId:'com.royalasia.hospitality.'+mode,appName:'Royal Asia '+(mode==='online'?'Online':'Local'),webDir:'www',backgroundColor:'#031717'}));
