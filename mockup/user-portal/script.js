let members = [];

// ------------------- Section Switching -------------------
function showSection(id){
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');

  // Render lists
  if(id === 'health') renderHealth();
  if(id === 'nutrition') renderNutrition();
  renderGroups();
}

// ------------------- Add Family Member -------------------
function addMember(){
  const container = document.getElementById('members');
  const index = members.length;

  const div = document.createElement('div');
  div.classList.add('card');
  div.innerHTML = `
    <h3>Family Member</h3>
    <input type="text" placeholder="Surname" id="surname${index}">
    <input type="text" placeholder="First Name" id="firstname${index}">
    <input type="text" placeholder="Middle Name" id="middlename${index}">
    <select id="gender${index}"><option value="">--Gender--</option><option>Male</option><option>Female</option></select>
    <input type="text" placeholder="Place of Birth" id="birthplace${index}">
    <input type="date" id="dob${index}">
    <input type="number" placeholder="Age" id="age${index}" readonly>
    <input type="text" placeholder="Civil Status" id="civilStatus${index}">
    <input type="text" placeholder="Occupation" id="occupation${index}">
    <input type="text" placeholder="Education" id="education${index}">
    <input type="text" placeholder="Purok / Street" id="memberPurok${index}">
    <input type="text" placeholder="Contact Number" id="contact${index}">
    <input type="email" placeholder="Email Address" id="email${index}">
  `;
  container.appendChild(div);

  // Auto-update age when DOB changes
  document.getElementById(`dob${index}`).addEventListener('change', ()=>{
    document.getElementById(`age${index}`).value = calculateAge(document.getElementById(`dob${index}`).value);
  });

  members.push(index);

  // Update Health, Nutrition, Seniors & Daycare
  renderHealth();
  renderNutrition();
  renderGroups();
}

// ------------------- Age & Classification -------------------
function calculateAge(dob){
  if(!dob) return 0;
  const birth = new Date(dob);
  const diff = Date.now() - birth.getTime();
  return new Date(diff).getUTCFullYear() - 1970;
}

function classifyAge(age){
  if(age <= 5) return "Infant/Daycare";
  if(age <= 12) return "Child";
  if(age <= 17) return "Youth";
  if(age <= 59) return "Adult";
  return "Senior";
}

// ------------------- Health Section -------------------
function renderHealth(){
  const list = document.getElementById('healthMemberList');
  const container = document.getElementById('healthCardContainer');
  list.innerHTML = '';
  container.innerHTML = '<p>Select a family member to view/edit health data.</p>';

  const allMembers = [{
    name: document.getElementById('headFirstname').value + " " + document.getElementById('headSurname').value,
    age: document.getElementById('headAge').value,
    index: -1
  }];

  members.forEach(i=>{
    allMembers.push({
      name: document.getElementById(`firstname${i}`).value + " " + document.getElementById(`surname${i}`).value,
      age: document.getElementById(`age${i}`).value,
      index:i
    });
  });

  allMembers.forEach(member=>{
    const btn = document.createElement('button');
    btn.innerHTML = `${member.name} <span class="badge age">${classifyAge(member.age)}</span>`;
    btn.addEventListener('click', ()=> showHealthCard(member.index));
    list.appendChild(btn);
  });
}

function showHealthCard(index){
  const container = document.getElementById('healthCardContainer');
  let firstname, surname;

  if(index === -1){
    firstname = document.getElementById('headFirstname').value;
    surname = document.getElementById('headSurname').value;
  } else {
    firstname = document.getElementById(`firstname${index}`).value;
    surname = document.getElementById(`surname${index}`).value;
  }

  let illnessVal = document.getElementById(`illness${index}`)?.value || '';
  let chronicVal = document.getElementById(`chronic${index}`)?.value || '';
  let visitsVal = document.getElementById(`visits${index}`)?.value || 0;

  container.innerHTML = `
    <h4>👤 ${surname}, ${firstname}</h4>
    <label>Common Illnesses:</label><input type="text" id="illness${index}" value="${illnessVal}">
    <label>Chronic Conditions:</label><input type="text" id="chronic${index}" value="${chronicVal}">
    <label>Clinic Visits:</label><input type="number" id="visits${index}" value="${visitsVal}">
  `;
}

// ------------------- Nutrition Section -------------------
function renderNutrition(){
  const list = document.getElementById('nutritionMemberList');
  const container = document.getElementById('nutritionCardContainer');
  list.innerHTML = '';
  container.innerHTML = '<p>Select a family member to view/edit nutrition data.</p>';

  const allMembers = [{
    name: document.getElementById('headFirstname').value + " " + document.getElementById('headSurname').value,
    age: document.getElementById('headAge').value,
    nutrition: document.getElementById('nutrition-0')?.value || 'Normal',
    index: -1
  }];

  members.forEach(i=>{
    allMembers.push({
      name: document.getElementById(`firstname${i}`).value + " " + document.getElementById(`surname${i}`).value,
      age: document.getElementById(`age${i}`).value,
      nutrition: document.getElementById(`nutrition${i}`)?.value || 'Normal',
      index:i
    });
  });

  allMembers.forEach(member=>{
    const btn = document.createElement('button');
    btn.innerHTML = `${member.name} <span class="badge nutrition ${member.nutrition.toLowerCase()}">${member.nutrition}</span>`;
    btn.addEventListener('click', ()=> showNutritionCard(member.index));
    list.appendChild(btn);
  });
}

function showNutritionCard(index){
  const container = document.getElementById('nutritionCardContainer');
  let firstname, surname, age;

  if(index === -1){
    firstname = document.getElementById('headFirstname').value;
    surname = document.getElementById('headSurname').value;
    age = document.getElementById('headAge').value;
  } else {
    firstname = document.getElementById(`firstname${index}`).value;
    surname = document.getElementById(`surname${index}`).value;
    age = document.getElementById(`age${index}`).value;
  }

  let nutritionVal = document.getElementById(`nutrition${index}`)?.value || 'Normal';

  container.innerHTML = `
    <h4>👤 ${surname}, ${firstname}</h4>
    <label>Nutrition Status:</label>
    <select id="nutrition${index}">
      <option value="Underweight" ${nutritionVal==='Underweight'?'selected':''}>Underweight</option>
      <option value="Normal" ${nutritionVal==='Normal'?'selected':''}>Normal</option>
      <option value="Overweight" ${nutritionVal==='Overweight'?'selected':''}>Overweight</option>
    </select>
    <p>Age Group: <strong>${classifyAge(age)}</strong></p>
  `;
}

// ------------------- Seniors & Daycare -------------------
function renderGroups(){
  const seniors = document.getElementById('seniorContainer');
  const daycare = document.getElementById('daycareContainer');
  seniors.innerHTML = '';
  daycare.innerHTML = '';

  const allMembers = [{
    age: document.getElementById('headAge').value,
    name: document.getElementById('headFirstname').value + " " + document.getElementById('headSurname').value
  }];

  members.forEach(i=>{
    allMembers.push({
      age: document.getElementById(`age${i}`).value,
      name: document.getElementById(`firstname${i}`).value + " " + document.getElementById(`surname${i}`).value
    });
  });

  allMembers.forEach(m=>{
    if(m.age >= 60) seniors.innerHTML += `<p>👵 ${m.name}</p>`;
    if(m.age <= 5 && m.age > 0) daycare.innerHTML += `<p>👶 ${m.name}</p>`;
  });
}

// ------------------- Submit Household -------------------
function submitHousehold(){
  const head = {
    surname: document.getElementById('headSurname').value,
    firstname: document.getElementById('headFirstname').value,
    middlename: document.getElementById('headMiddlename').value,
    gender: document.getElementById('headGender').value,
    birthplace: document.getElementById('headBirthplace').value,
    dob: document.getElementById('headDob').value,
    age: document.getElementById('headAge').value,
    civilStatus: document.getElementById('headCivilStatus').value,
    occupation: document.getElementById('headOccupation').value,
    education: document.getElementById('headEducation').value,
    purok: document.getElementById('headPurok').value,
    contact: document.getElementById('headContact').value,
    email: document.getElementById('headEmail').value,
    nutrition: document.getElementById('nutrition-0')?.value || 'Normal',
    illness: document.getElementById('illness-0')?.value || '',
    chronic: document.getElementById('chronic-0')?.value || '',
    visits: document.getElementById('visits-0')?.value || 0
  };

  let residents = [head];

  members.forEach(i=>{
    residents.push({
      surname: document.getElementById(`surname${i}`).value,
      firstname: document.getElementById(`firstname${i}`).value,
      middlename: document.getElementById(`middlename${i}`).value,
      gender: document.getElementById(`gender${i}`).value,
      birthplace: document.getElementById(`birthplace${i}`).value,
      dob: document.getElementById(`dob${i}`).value,
      age: document.getElementById(`age${i}`).value,
      civilStatus: document.getElementById(`civilStatus${i}`).value,
      occupation: document.getElementById(`occupation${i}`).value,
      education: document.getElementById(`education${i}`).value,
      purok: document.getElementById(`memberPurok${i}`).value,
      contact: document.getElementById(`contact${i}`).value,
      email: document.getElementById(`email${i}`).value,
      nutrition: document.getElementById(`nutrition${i}`)?.value || 'Normal',
      illness: document.getElementById(`illness${i}`)?.value || '',
      chronic: document.getElementById(`chronic${i}`)?.value || '',
      visits: document.getElementById(`visits${i}`)?.value || 0
    });
  });

  localStorage.setItem("residents", JSON.stringify(residents));
  alert("✅ Household saved successfully!");

  // Re-render all sections
  renderHealth();
  renderNutrition();
  renderGroups();
}

// ------------------- Auto-calc Head Age -------------------
document.getElementById('headDob').addEventListener('change', ()=>{
  document.getElementById('headAge').value = calculateAge(document.getElementById('headDob').value);
  renderGroups();
});
