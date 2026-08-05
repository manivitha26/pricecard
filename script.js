// ===========================================
// TechNova Premium Login / Signup
// ===========================================

// Tabs

const loginTab = document.getElementById("loginTab");
const signupTab = document.getElementById("signupTab");

const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");

// Loader & Toast

const loader = document.getElementById("loader");
const toast = document.getElementById("toast");

// Theme

const themeBtn = document.getElementById("themeBtn");

// Password Strength

const password = document.getElementById("password");
const strengthBar = document.getElementById("strengthBar");

// ===========================================
// Login Signup Switch
// ===========================================

loginTab.addEventListener("click", () => {

loginTab.classList.add("active");
signupTab.classList.remove("active");

loginForm.classList.add("active");
signupForm.classList.remove("active");

});

signupTab.addEventListener("click", () => {

signupTab.classList.add("active");
loginTab.classList.remove("active");

signupForm.classList.add("active");
loginForm.classList.remove("active");

});

// ===========================================
// Show Password
// ===========================================

document.querySelectorAll(".showPassword").forEach(btn=>{

btn.addEventListener("click",()=>{

const input=btn.parentElement.querySelector("input");

if(input.type==="password"){

input.type="text";

btn.innerHTML="<i class='fas fa-eye-slash'></i>";

}else{

input.type="password";

btn.innerHTML="<i class='fas fa-eye'></i>";

}

});

});

// ===========================================
// Password Strength
// ===========================================

password.addEventListener("keyup",()=>{

const value=password.value;

if(value.length<4){

strengthBar.style.width="25%";
strengthBar.style.background="red";

}

else if(value.length<8){

strengthBar.style.width="60%";
strengthBar.style.background="orange";

}

else if(value.match(/[A-Z]/)
&&value.match(/[0-9]/)
&&value.match(/[!@#$%^&*]/)){

strengthBar.style.width="100%";
strengthBar.style.background="limegreen";

}

else{

strengthBar.style.width="80%";
strengthBar.style.background="#2563eb";

}

});

// ===========================================
// Email Validation
// ===========================================

function validEmail(email){

return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

}

// ===========================================
// Toast
// ===========================================

function showToast(message,color){

toast.innerHTML=message;

toast.style.background=color;

toast.style.display="block";

setTimeout(()=>{

toast.style.display="none";

},3000);

}

// ===========================================
// Loader
// ===========================================

function showLoader(){

loader.style.display="flex";

}

function hideLoader(){

loader.style.display="none";

}

// ===========================================
// Login
// ===========================================

loginForm.addEventListener("submit",(e)=>{

e.preventDefault();

const email=document.getElementById("loginEmail").value.trim();

const pass=document.getElementById("loginPassword").value.trim();

if(email===""||pass===""){

showToast("Please fill all fields","red");

return;

}

if(!validEmail(email)){

showToast("Enter a valid email","orange");

return;

}

showLoader();

setTimeout(()=>{

hideLoader();

showToast("Login Successful ✔","#16a34a");

loginForm.reset();

},1800);

});

// ===========================================
// Signup
// ===========================================

signupForm.addEventListener("submit",(e)=>{

e.preventDefault();

const name=document.getElementById("name").value.trim();

const email=document.getElementById("email").value.trim();

const pass=document.getElementById("password").value.trim();

const confirm=document.getElementById("confirmPassword").value.trim();

if(name===""||email===""||pass===""||confirm===""){

showToast("Complete all fields","red");

return;

}

if(!validEmail(email)){

showToast("Invalid Email","orange");

return;

}

if(pass.length<6){

showToast("Password must be at least 6 characters","red");

return;

}

if(pass!==confirm){

showToast("Passwords do not match","red");

return;

}

showLoader();

setTimeout(()=>{

hideLoader();

showToast("Account Created Successfully 🎉","#16a34a");

signupForm.reset();

strengthBar.style.width="0";

},2000);

});

// ===========================================
// Dark Mode
// ===========================================

themeBtn.addEventListener("click",()=>{

document.body.classList.toggle("dark");

if(document.body.classList.contains("dark")){

themeBtn.className="fas fa-sun";

}else{

themeBtn.className="fas fa-moon";

}

});

// ===========================================
// Remember Email
// ===========================================

const remember=document.querySelector(".options input");

const loginEmail=document.getElementById("loginEmail");

window.onload=()=>{

const saved=localStorage.getItem("technova-email");

if(saved){

loginEmail.value=saved;

remember.checked=true;

}

};

loginForm.addEventListener("submit",()=>{

if(remember.checked){

localStorage.setItem("technova-email",loginEmail.value);

}else{

localStorage.removeItem("technova-email");

}

});

// ===========================================
// Floating Input Animation
// ===========================================

document.querySelectorAll(".input-box input").forEach(input=>{

input.addEventListener("focus",()=>{

input.parentElement.classList.add("focus");

});

input.addEventListener("blur",()=>{

if(input.value===""){

input.parentElement.classList.remove("focus");

}

});

});

// ===========================================
// Button Ripple Effect
// ===========================================

document.querySelectorAll(".btn").forEach(button=>{

button.addEventListener("click",(e)=>{

let x=e.clientX-e.target.offsetLeft;

let y=e.clientY-e.target.offsetTop;

let ripple=document.createElement("span");

ripple.className="ripple";

ripple.style.left=x+"px";

ripple.style.top=y+"px";

button.appendChild(ripple);

setTimeout(()=>{

ripple.remove();

},600);

});

});