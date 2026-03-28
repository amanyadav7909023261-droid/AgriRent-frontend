// RENT BUTTON
function rentNow(item){
  document.getElementById('equipmentName').value = item;
}

// RENT FORM
document.getElementById('rentForm')?.addEventListener('submit', function(e){
  e.preventDefault();

  let data = {
    name: document.getElementById('name').value,
    equipment: document.getElementById('equipmentName').value,
    date: document.getElementById('date').value
  };

  localStorage.setItem('rentData', JSON.stringify(data));
  alert('Booked Successfully');
});

// SIGNUP
function signup(){
  let u = document.getElementById('signupUser').value;
  let p = document.getElementById('signupPass').value;

  localStorage.setItem('user', JSON.stringify({u,p}));
  alert('Signup Success');
  window.location='login.html';
}

// LOGIN
function login(){
  let u = document.getElementById('loginUser').value;
  let p = document.getElementById('loginPass').value;
  let data = JSON.parse(localStorage.getItem('user'));

  if(data && data.u === u && data.p === p){
    localStorage.setItem('isLoggedIn','true');
    alert('Login Success');
    window.location='dashboard.html';
  } else {
    alert('Invalid');
  }
}

// DASHBOARD DATA
if(document.querySelector('table')){
  let d = JSON.parse(localStorage.getItem('rentData'));
  if(d){
    let table = document.querySelector('table');
    let row = table.insertRow();
    row.insertCell(0).innerHTML = d.name;
    row.insertCell(1).innerHTML = d.equipment;
    row.insertCell(2).innerHTML = d.date;
  }
}

// LOGIN PROTECTION
if(window.location.pathname.includes('dashboard.html')){
  if(localStorage.getItem('isLoggedIn') !== 'true'){
    alert('Login First');
    window.location='login.html';
  }
}

// LOGOUT
function logout(){
  localStorage.removeItem('isLoggedIn');
  window.location='login.html';
}