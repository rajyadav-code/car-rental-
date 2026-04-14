function showPage(id){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.getElementById('page-'+id).classList.add('active');
  document.querySelectorAll('.nav-links a').forEach(a=>a.classList.remove('active'));
  const map={home:0,cars:1,booking:2,about:3,contact:4};
  const links=document.querySelectorAll('.nav-links a');
  if(links[map[id]])links[map[id]].classList.add('active');
  window.scrollTo({top:0,behavior:'smooth'});
}
function selectPay(el){
  document.querySelectorAll('.pay-opt').forEach(p=>p.classList.remove('selected'));
  el.classList.add('selected');
}
// Redirect to login page
function goToLogin() {
    window.location.href = "driveeasy-login.html";
}

// Protect page (only logged-in users allowed)
window.onload = function () {
    let isLoggedIn = localStorage.getItem("isLoggedIn");

    if (isLoggedIn !== "true") {
        window.location.href = "driveeasy-login.html";
    }
};

// Logout function (optional but important)
function logout() {
    localStorage.removeItem("isLoggedIn");
    window.location.href = "driveeasy-login.html";
}