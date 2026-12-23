const fs=require('fs'), CS=require('./search.js');
const recs=CS.parseCSV(fs.readFileSync('companies.csv','utf8'));
console.log('records',recs.length, recs[0]);
function t(label,q,f){const o=CS.search(recs,q,f||{});console.log(label,'total',o.total,'top',o.results.slice(0,3).map(r=>r.record.name+' ['+r.reason+' '+r.score.toFixed(2)+']'));}
const withOld=recs.find(r=>r.oldName);
t('exact name',recs[0].name);
t('old name',withOld.oldName);
t('misspelled',recs[0].name.replace(/a/i,'e').replace(/r/i,''));
t('transposed',recs[1].name.split(' ')[0].split('').reverse().join(''));
t('cin full',recs[2].cin);
t('cin partial',recs[2].cin.slice(0,8));
t('filtered',recs[0].name.split(' ')[0],{state:recs[0].state});
t('filtered-out',recs[0].name,{state:'__none__'});
t('no match','zzqqxxyy nonexistent');
t('long input','x'.repeat(500));
console.log('states',CS.facet(recs,'state').length,'statuses',CS.facet(recs,'status'));
console.log('similar',CS.similar(recs,recs[0]).map(s=>s.record.name));
