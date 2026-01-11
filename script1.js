
function openLogin(){
  loginModal.style.display="flex";
}
function openSignup(){
  signupModal.style.display="flex";
}

function switchToSignup(){
  loginModal.style.display="none";
  signupModal.style.display="flex";
}

function switchToLogin(){
  signupModal.style.display="none";
  loginModal.style.display="flex";
}

function signup(){
  localStorage.setItem("name", signupName.value);
  localStorage.setItem("email", signupEmail.value);
  localStorage.setItem("password", signupPass.value);

  alert("Account created!");
  switchToLogin();
}


function login(){
  if(loginEmail.value===localStorage.getItem("email") &&
     loginPass.value===localStorage.getItem("password")){
    window.location.href="dashboard.html";
  }else{
    alert("Invalid login");
  }
}

