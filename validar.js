// Campos e regras da area da campanha (usado pelo servidor e pela demonstracao)
export const erro=(c,m)=>{throw{c,m}};
export const T={
 contatos:{nome:'t!',telefone:'t',mun:'i!',zona:'i',bairro:'t',papel:'t',intencao:'t',consentimento:'i',consent_data:'t',consent_como:'t',obs:'t'},
 demandas:{titulo:'t!',mun:'i!',bairro:'t',area:'t',status:'t',prazo:'t',responsavel:'t',obs:'t'},
 metas:{mun:'i!',meta:'i!',responsavel:'t'},
 agenda:{titulo:'t!',data:'t!',hora:'t',mun:'i!',local:'t',responsavel:'t',status:'t'},
 disputas:{nome:'t!',cargo:'t!',mun:'i',ano:'i!'},
 pesquisas:{disputa:'t!',instituto:'t!',tipo:'t!',registro:'t',ini:'t!',fim:'t!',entrevistas:'i',margem:'n',base:'t!',resultados:'j!',outros:'n',fonte:'t',obs:'t'}};
const OP={tipo:['Registrada','Interna'],base:['total','validos'],cargo:['Presidente','Governador','Senador','Deputado federal','Deputado estadual','Prefeito','Vereador'],papel:['Eleitor','Apoiador','Liderança','Voluntário'],intencao:['Não informou','Vota','Tende a votar','Indeciso','Não vota'],status:['A fazer','Em andamento','Concluído','Agendado','Realizado','Cancelado']};
export function valida(t,b,existeDisputa=()=>true){const o={};for(const[k,v]of Object.entries(T[t])){let x=b[k];if(x===undefined||x===null||x==='')x=null;
  if(v[1]=='!'&&x===null)erro(400,`Preencha o campo ${({mun:'município',titulo:'título'})[k]||k}.`);
  if(x!==null&&v[0]=='i'){x=Number(x);if(!Number.isInteger(x)||x<0)erro(400,`Valor inválido em ${k}.`)}
  if(x!==null&&v[0]=='n'){x=Number(String(x).replace(',','.'));if(!isFinite(x)||x<0||x>100)erro(400,`Porcentagem inválida em ${k}.`)}
  if(x!==null&&v[0]=='j'){if(!Array.isArray(x)||!x.length||x.length>30)erro(400,'Informe pelo menos um candidato.');x=JSON.stringify(x.map(c=>{const n=String(c.n||'').trim().slice(0,80),q=Number(c.v);if(!n||c.v===''||c.v==null||!isFinite(q)||q<0||q>100)erro(400,'Confira o nome e a porcentagem de cada candidato.');return{n,p:String(c.p||'').trim().toUpperCase().slice(0,20),v:q}}))}
  if(x!==null&&v[0]=='t'){x=String(x).trim().slice(0,1000);if(OP[k]&&!OP[k].includes(x))erro(400,`Opção inválida em ${k}.`)}o[k]=x}
  if(t=='disputas'&&(o.ano<2020||o.ano>2060))erro(400,'Ano inválido.');
  if(t=='pesquisas'){
   for(const k of['ini','fim'])if(!/^\d{4}-\d\d-\d\d$/.test(o[k])||isNaN(Date.parse(o[k])))erro(400,'Data inválida.');if(o.ini>o.fim)erro(400,'O início da pesquisa vem depois do fim.');
   if(o.tipo=='Registrada'&&!/^[A-Z]{2}-\d{5}\/\d{4}$/.test(o.registro||''))erro(400,'Informe o registro no TSE, como PB-01234/2026.');
   if(o.fonte&&!/^https?:\/\//.test(o.fonte))erro(400,'O link da fonte precisa começar com http.');
   if(o.margem!=null&&o.margem>20)erro(400,'Confira a margem de erro.');const l=JSON.parse(o.resultados),tt=l.reduce((a,x)=>a+x.v,0)+(o.outros||0);
   if(new Set(l.map(x=>x.n.toLowerCase())).size<l.length)erro(400,'Há candidato repetido.');if(tt>101.5)erro(400,`A soma deu ${tt.toLocaleString('pt-BR',{maximumFractionDigits:1})}%. O máximo é 100%.`);if(o.base=='validos'&&o.outros)erro(400,'Em votos válidos não entram brancos, nulos e indecisos.');
   if(/^\d+$/.test(o.disputa)&&!existeDisputa(+o.disputa))erro(400,'Esta disputa não existe mais.')}
  if(o.mun!=null&&o.mun>222)erro(400,'Município inválido.');
  if(t=='contatos'){if(o.consentimento!==1)erro(400,'Só dá para guardar o contato com a autorização da pessoa.');o.consent_data||=new Date().toLocaleDateString('sv')}
  if(t=='metas'&&o.meta<1)erro(400,'A meta precisa ser maior que zero.');return o}
