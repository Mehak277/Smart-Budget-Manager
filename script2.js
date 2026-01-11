if(!localStorage.getItem("email")){
  window.location.href="login.html";
}

document.getElementById("userName").innerText =
  localStorage.getItem("name") || "User";

let budget = 0;
let spent = 0;
let data = { Food:0, Travel:0, Shopping:0, Bills:0, Others:0 };

const chart = new Chart(document.getElementById("chart"), {
  type:"pie",
  data:{
    labels:Object.keys(data),
    datasets:[{ data:Object.values(data) }]
  },
  options:{ responsive:true, maintainAspectRatio:false }
});

function openBudget(){
  document.getElementById("budgetInput").value = budget;
  document.getElementById("modal").style.display="flex";
}

function closeBudget(){
  document.getElementById("modal").style.display="none";
}

function saveBudget(){
  budget = +document.getElementById("budgetInput").value;
  spent = 0;
  for(let k in data) data[k] = 0;
  updateUI();
  chart.data.datasets[0].data = Object.values(data);
  chart.update();
  closeBudget();
}

function addExpense(){
  let amt = +document.getElementById("amount").value;
  let cat = document.getElementById("category").value;

  if(amt<=0) return alert("Enter valid amount");

  spent += amt;
  data[cat] += amt;

  updateUI();
  chart.data.datasets[0].data = Object.values(data);
  chart.update();
}

function updateUI(){
  totalBudget.innerText = "₹"+budget;
  totalSpent.innerText = "₹"+spent;
  remaining.innerText = "₹"+(budget-spent);

  warning.style.display = spent > budget ? "block" : "none";
}

function logout(){
  localStorage.clear();
  window.location.href="index.html";
}
