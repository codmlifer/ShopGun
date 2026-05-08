const products = [
  {id:'SF-101',name:'M4 CQBR Block I',brand:'Tokyo Marui',cat:'Привода',price:18490,stock:14,status:'active'},
  {id:'SF-102',name:'Trident MK2 SPR',brand:'Krytac',cat:'Привода',price:24900,stock:3,status:'low'},
  {id:'SF-103',name:'Sawfly MAX Очки',brand:'Revision',cat:'Захист',price:6200,stock:0,status:'out'},
  {id:'SF-104',name:'M-LOK Rail System',brand:'Magpul',cat:'Апгрейд',price:3400,stock:22,status:'active'},
  {id:'SF-105',name:'Cobra тактический жилет',brand:'Condor',cat:'Тактика',price:8900,stock:7,status:'active'},
  {id:'SF-106',name:'Glock 18C GBB',brand:'Tokyo Marui',cat:'Привода',price:11200,stock:2,status:'low'},
  {id:'SF-107',name:'SRB1-S Full Auto',brand:'Specna Arms',cat:'Привода',price:9800,stock:18,status:'active'},
];

const users = [
  {initials:'АП',name:'Алексей Петров',email:'a.petrov@mail.com',role:'admin',orders:41,reg:'12.01.2024',color:'#4A5240'},
  {initials:'СК',name:'Светлана Ким',email:'skim@x.com',role:'user',orders:8,reg:'03.03.2024',color:'#185FA5'},
  {initials:'МВ',name:'Максим Волков',email:'m.volkov@gmail.com',role:'user',orders:17,reg:'19.11.2023',color:'#993C1D'},
  {initials:'ЕЛ',name:'Екатерина Лукина',email:'elukina@mail.com',role:'user',orders:3,reg:'28.04.2025',color:'#534AB7'},
  {initials:'ИС',name:'Иван Соколов',email:'sokolov@x.com',role:'user',orders:25,reg:'07.06.2023',color:'#0F6E56'},
  {initials:'ДЗ',name:'Дмитрий Захаров',email:'d.zakh@gmail.com',role:'admin',orders:0,reg:'01.01.2024',color:'#854F0B'},
];

const orders = [
  {id:'#2041',client:'А. Петров',date:'08.05.26',sum:'₴ 18 490',status:'new'},
  {id:'#2040',client:'С. Ким',date:'08.05.26',sum:'₴ 4 300',status:'new'},
  {id:'#2039',client:'М. Волков',date:'07.05.26',sum:'₴ 24 900',status:'ship'},
  {id:'#2038',client:'Е. Лукина',date:'07.05.26',sum:'₴ 6 200',status:'done'},
  {id:'#2037',client:'И. Соколов',date:'06.05.26',sum:'₴ 11 200',status:'done'},
  {id:'#2036',client:'Д. Захаров',date:'05.05.26',sum:'₴ 3 400',status:'ship'},
];

const statusLabel = {active:'В наявності',low:'Мало',out:'Нема в наявності'};
const statusCls = {active:'active',low:'low',out:'out'};
const orderStatusLabel = {new:'Новий',ship:'Відправлений',done:'Виконаний'};
const orderStatusCls = {new:'out',ship:'low',done:'active'};

function renderProducts(data){
  document.getElementById('prodBody').innerHTML = data.map(p=>`<tr>
    <td style="color:#A8A5A0;font-size:11px">${p.id}</td>
    <td style="font-weight:500">${p.name}</td>
    <td style="color:#6B6860">${p.brand}</td>
    <td>${p.cat}</td>
    <td>₴ ${p.price.toLocaleString()}</td>
    <td style="color:${p.stock===0?'#A32D2D':p.stock<=3?'#854F0B':'inherit'};font-weight:${p.stock<=3?'500':'400'}">${p.stock}</td>
    <td><span class="status ${statusCls[p.status]}"><span class="status-dot"></span>${statusLabel[p.status]}</span></td>
    <td><div class="row-actions"><i class="ti ti-edit" title="Редактировать"></i><i class="ti ti-trash del" title="Удалить"></i></div></td>
  </tr>`).join('');
}

function renderUsers(data){
  document.getElementById('userBody').innerHTML = data.map(u=>`<tr>
    <td><div class="user-ava" style="background:${u.color}">${u.initials}</div></td>
    <td style="font-weight:500">${u.name}</td>
    <td style="color:#6B6860;font-size:12px">${u.email}</td>
    <td><span class="role ${u.role}">${u.role==='admin'?'Админ':'Покупатель'}</span></td>
    <td style="text-align:center">${u.orders}</td>
    <td style="color:#A8A5A0;font-size:12px">${u.reg}</td>
    <td><div class="row-actions"><i class="ti ti-edit" title="Редактировать"></i><i class="ti ti-trash del" title="Удалить"></i></div></td>
  </tr>`).join('');
}

function renderOrders(data){
  document.getElementById('orderBody').innerHTML = data.map(o=>`<tr>
    <td style="color:#A8A5A0;font-size:12px">${o.id}</td>
    <td>${o.client}</td>
    <td style="color:#6B6860;font-size:12px">${o.date}</td>
    <td style="font-weight:500">${o.sum}</td>
    <td><span class="status ${orderStatusCls[o.status]}"><span class="status-dot"></span>${orderStatusLabel[o.status]}</span></td>
    <td><div class="row-actions"><i class="ti ti-eye" title="Просмотр"></i></div></td>
  </tr>`).join('');
}

document.getElementById('prodSearch').addEventListener('input', filterProds);
document.getElementById('catFilter').addEventListener('change', filterProds);
document.getElementById('stockFilter').addEventListener('change', filterProds);
function filterProds(){
  const q = document.getElementById('prodSearch').value.toLowerCase();
  const cat = document.getElementById('catFilter').value;
  const stock = document.getElementById('stockFilter').value;
  renderProducts(products.filter(p=>{
    return (!q || p.name.toLowerCase().includes(q) || p.id.toLowerCase().includes(q))
      && (!cat || p.cat===cat)
      && (!stock || p.status===stock);
  }));
}

document.getElementById('userSearch').addEventListener('input', filterUsers);
document.getElementById('roleFilter').addEventListener('change', filterUsers);
function filterUsers(){
  const q = document.getElementById('userSearch').value.toLowerCase();
  const role = document.getElementById('roleFilter').value;
  renderUsers(users.filter(u=>
    (!q || u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q))
    && (!role || u.role===role)
  ));
}

function filterOrders(type, el){
  document.querySelectorAll('.tab-bar .tab').forEach(t=>t.classList.remove('on'));
  el.classList.add('on');
  renderOrders(type==='all' ? orders : orders.filter(o=>o.status===type));
}

function showSection(sec, el){
  ['stats','products','users','orders'].forEach(s=>{
    document.getElementById('sec-'+s).style.display = s===sec ? '' : 'none';
  });
  document.querySelectorAll('.nav-item').forEach(n=>n.classList.remove('active'));
  if(el) el.classList.add('active');
}

function openModal(){ document.getElementById('modalOverlay').classList.add('open'); }
function closeModal(){ document.getElementById('modalOverlay').classList.remove('open'); }
function closeModalOutside(e){ if(e.target===document.getElementById('modalOverlay')) closeModal(); }

renderProducts(products);
renderUsers(users);
renderOrders(orders);

new Chart(document.getElementById('revenueChart').getContext('2d'),{
  type:'bar',
  data:{
    labels:['1 мая','2 мая','3 мая','4 мая','5 мая','6 мая','7 мая','8 мая'],
    datasets:[{data:[24000,31000,18000,42000,38000,51000,29000,47000],backgroundColor:'#4A5240',borderRadius:4,borderSkipped:false}]
  },
  options:{
    responsive:true,maintainAspectRatio:false,
    plugins:{legend:{display:false},tooltip:{callbacks:{label:c=>'₴ '+c.raw.toLocaleString()}}},
    scales:{
      x:{grid:{display:false},ticks:{font:{size:11,family:'Barlow'},color:'#A8A5A0'}},
      y:{grid:{color:'rgba(0,0,0,0.05)'},ticks:{font:{size:11,family:'Barlow'},color:'#A8A5A0',callback:v=>'₴'+Math.round(v/1000)+'т'}}
    }
  }
});