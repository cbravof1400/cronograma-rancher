const cards=document.getElementById('cards');
const tbody=document.querySelector('#tbl tbody');
const title=document.getElementById('title');
arquitecturas.forEach((a,i)=>{
cards.innerHTML+=`<div class="col-md-4"><div class="card p-3" onclick="abrir(${i})"><h5>${a.name}</h5><div>${a.resp}</div></div></div>`;
});
function abrir(i){
title.textContent=arquitecturas[i].name+' - '+arquitecturas[i].resp;
document.getElementById('tbl').style.display='';
tbody.innerHTML='';
const key='arch_'+i;
let datos=JSON.parse(localStorage.getItem(key)||'[]');
if(!datos.length){datos=actividades.map(x=>({act:x,inicio:'',fin:'',pct:0,notas:''}));}
datos.forEach((d,idx)=>{
let tr=document.createElement('tr');
tr.innerHTML=`<td>${d.act}</td>
<td><input type=date value="${d.inicio}"></td>
<td><input type=date value="${d.fin}"></td>
<td><input type=number min=0 max=100 value="${d.pct}"></td>
<td><input value="${d.notas}"></td>`;
[1,2,3,4].forEach((c,n)=>{
tr.cells[c].firstChild.onchange=()=>{
d.inicio=tr.cells[1].firstChild.value;
d.fin=tr.cells[2].firstChild.value;
d.pct=tr.cells[3].firstChild.value;
d.notas=tr.cells[4].firstChild.value;
datos[idx]=d;
localStorage.setItem(key,JSON.stringify(datos));
};
});
tbody.appendChild(tr);
});
}