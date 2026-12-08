import {spawn} from 'node:child_process';
const children=[spawn(process.execPath,['server.js'],{stdio:'inherit'}),spawn(process.execPath,['node_modules/vite/bin/vite.js','--host','0.0.0.0'],{stdio:'inherit'})];
for(const child of children)child.on('exit',code=>{if(code)console.error(`Development process exited with ${code}`);for(const c of children)if(c!==child)c.kill();process.exitCode=code||0});
for(const signal of ['SIGINT','SIGTERM'])process.on(signal,()=>{children.forEach(c=>c.kill(signal))});
