const fs=require('fs'),assert=require('assert')
eval(['missions','accounts','cases','finals','cast','story','gifts','documents','counter','atlas'].map(n=>fs.readFileSync(n+'.js','utf8')).join('\n')+fs.readFileSync('tests/check.js','utf8'))
