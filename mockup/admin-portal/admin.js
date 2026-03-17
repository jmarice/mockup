// ------------------- Section Switching -------------------
function showSection(id){
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');

  if(id==='dashboard') renderDashboard();
  if(id==='households') renderHouseholds();
  if(id==='health') renderHealthNutrition();
  if(id==='seniors') renderGroups();
  if(id==='daycare') renderGroups();
}

// ------------------- Render Dashboard -------------------
function renderDashboard(){
  const residents = JSON.parse(localStorage.getItem('residents')||'[]');
  const households = [...new Set(residents.map(r=>r.householdId))];
  document.getElementById('totalHouseholds').innerText = households.length;
  document.getElementById('totalResidents').innerText = residents.length;
  document.getElementById('totalSeniors').innerText = residents.filter(r=>r.age>=60).length;
  document.getElementById('totalDaycare').innerText = residents.filter(r=>r.age<=5).length;
}

// ------------------- Households -------------------
function renderHouseholds(){
  const table = document.getElementById('householdTable').querySelector('tbody');
  table.innerHTML = '';
  const residents = JSON.parse(localStorage.getItem('residents')||'[]');
  const grouped = {};
  residents.forEach(r=>{
    if(!grouped[r.householdId]) grouped[r.householdId]=[];
    grouped[r.householdId].push(r);
  });
  Object.keys(grouped).forEach(hid=>{
    const members = grouped[hid];
    const head = members.find(m=>m.household==='head');
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${hid}</td>
      <td>${head.firstname} ${head.surname}</td>
      <td>${head.purok}</td>
      <td>${members.length}</td>
      <td><button onclick="viewHousehold('${hid}')">View</button></td>
    `;
    table.appendChild(row);
  });
}
function viewHousehold(hid){ alert("Detailed household view for "+hid); }

// ------------------- Health & Nutrition -------------------
function renderHealthNutrition(){
  const residents = JSON.parse(localStorage.getItem('residents')||'[]');
  const healthList = document.getElementById('healthMemberList');
  const nutritionList = document.getElementById('nutritionMemberList');
  const healthContainer = document.getElementById('healthCardContainer');
  const nutritionContainer = document.getElementById('nutritionCardContainer');
  healthList.innerHTML=''; nutritionList.innerHTML=''; healthContainer.innerHTML='<p>Select a member</p>'; nutritionContainer.innerHTML='<p>Select a member</p>';

  residents.forEach((r,i)=>{
    const hBtn = document.createElement('button');
    hBtn.innerHTML=`${r.firstname} ${r.surname} <span class="badge age">${r.ageGroup||'N/A'}</span>`;
    hBtn.onclick=()=>showHealthCard(i); healthList.appendChild(hBtn);

    const nBtn = document.createElement('button');
    nBtn.innerHTML=`${r.firstname} ${r.surname} <span class="badge nutrition ${r.nutrition?.toLowerCase()||'normal'}">${r.nutrition||'Normal'}</span>`;
    nBtn.onclick=()=>showNutritionCard(i); nutritionList.appendChild(nBtn);
  });
}

function showHealthCard(i){
  const residents = JSON.parse(localStorage.getItem('residents')||'[]');
  const r = residents[i];
  const container = document.getElementById('healthCardContainer');
  container.innerHTML=`
    <h4>👤 ${r.firstname} ${r.surname}</h4>
    <label>Common Illnesses:</label><input value="${r.illness||''}" readonly>
    <label>Chronic Conditions:</label><input value="${r.chronic||''}" readonly>
    <label>Clinic Visits:</label><input value="${r.visits||0}" readonly>
  `;
}

function showNutritionCard(i){
  const residents = JSON.parse(localStorage.getItem('residents')||'[]');
  const r = residents[i];
  const container = document.getElementById('nutritionCardContainer');
  container.innerHTML=`
    <h4>👤 ${r.firstname} ${r.surname}</h4>
    <p>Age Group: <strong>${r.ageGroup||'N/A'}</strong></p>
    <p>Nutrition: <strong>${r.nutrition||'Normal'}</strong></p>
  `;
}

// ------------------- Seniors & Daycare -------------------
function renderGroups(){
  const residents = JSON.parse(localStorage.getItem('residents')||'[]');
  const seniors = document.getElementById('seniorContainer');
  const daycare = document.getElementById('daycareContainer');
  seniors.innerHTML=''; daycare.innerHTML='';
  residents.forEach(r=>{
    if(r.age>=60) seniors.innerHTML+=`<p>👵 ${r.firstname} ${r.surname}</p>`;
    if(r.age<=5) daycare.innerHTML+=`<p>👶 ${r.firstname} ${r.surname}</p>`;
  });
}

// ------------------- Reports -------------------
function exportCSV(){ alert("Export CSV coming soon!"); }
function generateCharts(){ alert("Charts generation coming soon!"); }
