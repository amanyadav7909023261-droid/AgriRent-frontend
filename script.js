// RENT BUTTON
function rentNow(item){
  const equipmentField = document.getElementById('equipmentName');
  if (equipmentField) {
    equipmentField.value = item;
  }
}

// LOAD STORES IN DROPDOWN
function loadStores(){
  let storeDropdown = document.getElementById('storeName');
  if(!storeDropdown) return;

  let admins = JSON.parse(localStorage.getItem('admins')) || [];

  admins.forEach(function(admin){
    let option = document.createElement('option');
    option.value = admin.storeName;
    option.textContent = admin.storeName;
    storeDropdown.appendChild(option);
  });
}

// RENT FORM
document.getElementById('rentForm')?.addEventListener('submit', function(e){
  e.preventDefault();

  let data = {
    name: document.getElementById('name').value,
    equipment: document.getElementById('equipmentName').value,
    storeName: document.getElementById('storeName').value,
    from: document.getElementById('fromDate').value,
    to: document.getElementById('toDate').value
  };

  let oldData = JSON.parse(localStorage.getItem('rentData')) || [];
  oldData.push(data);
  localStorage.setItem('rentData', JSON.stringify(oldData));

  alert('Booked Successfully');
});

// USER SIGNUP
function signup(){
  let u = document.getElementById('signupUser').value;
  let p = document.getElementById('signupPass').value;

  localStorage.setItem('user', JSON.stringify({u, p}));
  alert('Signup Success');
  window.location = './login.html';
}

// USER LOGIN
function login(){
  let u = document.getElementById('loginUser').value;
  let p = document.getElementById('loginPass').value;
  let data = JSON.parse(localStorage.getItem('user'));

  if(data && data.u === u && data.p === p){
    localStorage.setItem('isLoggedIn', 'true');
    alert('Login Success');
    window.location = './dashboard.html';
  } else {
    alert('Invalid');
  }
}

// ADMIN SIGNUP
function adminSignup(){
  let username = document.getElementById('adminSignupUser').value;
  let password = document.getElementById('adminSignupPass').value;
  let storeName = document.getElementById('adminStoreName').value;

  let admins = JSON.parse(localStorage.getItem('admins')) || [];

  let alreadyExists = admins.some(function(admin){
    return admin.username === username || admin.storeName === storeName;
  });

  if(alreadyExists){
    alert('Admin username or store name already exists');
    return;
  }

  admins.push({
    username: username,
    password: password,
    storeName: storeName
  });

  localStorage.setItem('admins', JSON.stringify(admins));
  alert('Admin Signup Success');
  window.location = './admin-login.html';
}

// ADMIN LOGIN
function adminLogin(){
  let username = document.getElementById('adminLoginUser').value;
  let password = document.getElementById('adminLoginPass').value;

  let admins = JSON.parse(localStorage.getItem('admins')) || [];

  let matchedAdmin = admins.find(function(admin){
    return admin.username === username && admin.password === password;
  });

  if(matchedAdmin){
    localStorage.setItem('isAdminLoggedIn', 'true');
    localStorage.setItem('currentAdmin', JSON.stringify(matchedAdmin));
    alert('Admin Login Success');
    window.location = './admin.html';
  } else {
    alert('Invalid Admin Credentials');
  }
}

// USER DASHBOARD DATA
if(window.location.pathname.includes('dashboard.html')){
  let allData = JSON.parse(localStorage.getItem('rentData')) || [];
  let table = document.querySelector('table');
  let shownKeys = [];

  allData.forEach(function(d){
    let row = table.insertRow();
    let key = d.name + '|' + d.storeName;

    if(shownKeys.includes(key)){
      row.insertCell(0).innerHTML = "";
      row.insertCell(1).innerHTML = "";
    } else {
      row.insertCell(0).innerHTML = d.name;
      row.insertCell(1).innerHTML = d.storeName;
      shownKeys.push(key);
    }

    row.insertCell(2).innerHTML = d.equipment;
    row.insertCell(3).innerHTML = d.from + " to " + d.to;
  });
}

// ADMIN DASHBOARD DATA
if(window.location.pathname.includes('admin.html')){
  if(localStorage.getItem('isAdminLoggedIn') === 'true'){
    let currentAdmin = JSON.parse(localStorage.getItem('currentAdmin'));
    let allData = JSON.parse(localStorage.getItem('rentData')) || [];
    let table = document.querySelector('table');
    let shownNames = [];

    let filteredData = allData.filter(function(d){
      return currentAdmin && d.storeName === currentAdmin.storeName;
    });

    filteredData.forEach(function(d){
      let row = table.insertRow();

      if(shownNames.includes(d.name)){
        row.insertCell(0).innerHTML = "";
      } else {
        row.insertCell(0).innerHTML = d.name;
        shownNames.push(d.name);
      }

      row.insertCell(1).innerHTML = d.storeName;
      row.insertCell(2).innerHTML = d.equipment;
      row.insertCell(3).innerHTML = d.from + " to " + d.to;
    });
  }
}

// USER LOGIN PROTECTION
if(window.location.pathname.includes('dashboard.html')){
  if(localStorage.getItem('isLoggedIn') !== 'true'){
    alert('Login First');
    window.location = './login.html';
  }
}

// ADMIN LOGIN PROTECTION
if(window.location.pathname.includes('admin.html')){
  if(localStorage.getItem('isAdminLoggedIn') !== 'true'){
    alert('Admin Login First');
    window.location = './admin-login.html';
  }
}

// LOGOUT
function logout(){
  localStorage.removeItem('isLoggedIn');
  localStorage.removeItem('isAdminLoggedIn');
  localStorage.removeItem('currentAdmin');
  window.location = './login.html';
}

// LOAD STORE DROPDOWN
loadStores();