const assert=require('node:assert/strict');
const fs=require('fs'),vm=require('vm'),db=require('../config/db/oracle');
const controller=require('../controllers/faturamentoController');
const query={emp:[1,2,3,4,5,6,7],dt_ini:'2026-08-26',dt_fin:'2026-09-25',vend:[30,11,2,1,66,106,96]};
const call=(c,q)=>new Promise((resolve,reject)=>c.apiMarcas({query:q},{json:x=>x.erro?reject(new Error(x.erro)):resolve(x),status(){return this;}}).catch(reject));
(async()=>{let sql,binds;const mock={simpleExecute:async(s,b)=>{if(!sql){sql=s;binds=b;}return {rows:[]};}};
const ctx={require:p=>p==='../config/db/oracle'?mock:require(p),module:{exports:{}},process,console,__dirname:require('path').resolve('controllers')};vm.runInNewContext(fs.readFileSync('controllers/faturamentoController.js','utf8'),ctx);await call(ctx.module.exports,query);
try{await db.init();const result=await call(controller,query);assert.equal(result.totais.valor_bruto,589859.56);assert.equal(result.totais.total_vendas,855);assert.equal(result.totais.total_itens,26153);assert.equal(result.totais.itens_unicos,1529);
const base=sql.slice(0,sql.indexOf(' SELECT CODVEND,APELIDO,'));const rows=(await db.simpleExecute(base+' SELECT * FROM ITENS_RAW',{di:query.dt_ini,df:query.dt_fin,e0:1,e1:2,e2:3,e3:4,e4:5,e5:6,e6:7})).rows;
const round=v=>Math.round((v+Number.EPSILON)*100)/100;
function verify(actual,q){const filtered=rows.filter(r=>(!q.vend||q.vend.includes(r.CODVEND))&&(!q.marca||q.marca.includes(r.MARCA))&&(!q.linha||q.linha.includes(r.LINHA))&&(!q.codprod||q.codprod.includes(r.CODPROD)));let bruto=0,devol=0;for(const r of filtered){const value=r.VLR_VENDA*(r.TOTAL_ITENS>0?r.VALOR_ITEM/r.TOTAL_ITENS:1/r.QTD_LINHAS);if(r.TIPMOV==='V')bruto+=value;else devol+=value;}assert.equal(actual.totais.valor_bruto,round(bruto));assert.equal(actual.totais.valor_devolucao,round(devol));assert.equal(actual.totais.valor_venda,round(bruto-devol));assert.equal(actual.totais.total_vendas,new Set(filtered.filter(r=>r.TIPMOV==='V').map(r=>r.NUNOTA)).size);}
verify(result,query);let checks=1;for(const r of rows.filter(r=>r.TIPMOV==='D'&&query.vend.includes(r.CODVEND)).filter((r,i,a)=>a.findIndex(x=>x.MARCA===r.MARCA&&x.CODVEND===r.CODVEND)===i)){const q={...query,marca:[r.MARCA],vend:[r.CODVEND]};verify(await call(controller,q),q);checks++;}
const r=rows.find(r=>r.TIPMOV==='D'&&query.vend.includes(r.CODVEND));if(r){const q={...query,marca:[r.MARCA],vend:[r.CODVEND],linha:[r.LINHA],codprod:[r.CODPROD]};verify(await call(controller,q),q);checks++;}
console.log(JSON.stringify({checks,totais:result.totais,vendedores:result.vendedores},null,2));
}finally{await db.close();}})().catch(e=>{console.error(e);process.exitCode=1;});
