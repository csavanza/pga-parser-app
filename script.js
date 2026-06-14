let parsedResults = [];
let pgaResults = [];
let adminResults = [];
let cashbackResults = [];
let cashbackTableData = [[],[],[]];

/* TAB */
function showTab(id){
  document.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

/* =====================
   WITHDRAW PARSER
===================== */
function parseData(){
  const text = document.getElementById("inputText").value;
  const lines = text.split("\n");

  parsedResults = [];

  for(let i=0;i<lines.length;i++){
    if(lines[i].includes("ID")){
      const id = lines[i+1] || "";
      const name = lines[i+2] || "";
      const bank = lines[i+3] || "";
      const amount = lines[i+4] || "";

      parsedResults.push({id,name,bank,amount});
    }
  }

  renderWithdraw();
}

function renderWithdraw(){
  let html = "<table><tr><th>ID</th><th>Name</th><th>Bank</th><th>Amount</th></tr>";

  parsedResults.forEach(r=>{
    html += `<tr>
      <td>${r.id}</td>
      <td>${r.name}</td>
      <td>${r.bank}</td>
      <td>${r.amount}</td>
    </tr>`;
  });

  html += "</table>";

  document.getElementById("results").innerHTML = html;
}

/* COPY */
function copyResults(){
  const text = parsedResults.map(r=>`${r.id}\t${r.amount}`).join("\n");
  navigator.clipboard.writeText(text);
}

/* CLEAR */
function clearData(){
  document.getElementById("inputText").value="";
  document.getElementById("results").innerHTML="";
  parsedResults=[];
}

/* =====================
   CSV DEPOSIT
===================== */
function handleFileSelect(e){
  const file = e.target.files[0];
  const reader = new FileReader();

  reader.onload = function(ev){
    const lines = ev.target.result.split("\n");
    pgaResults = [];

    for(let i=1;i<lines.length;i++){
      const cols = lines[i].split(",");
      if(cols.length>=3){
        pgaResults.push({
          id:cols[0],
          amount:cols[1],
          ref:cols[2]
        });
      }
    }

    renderDeposit();
  }

  reader.readAsText(file);
}

function renderDeposit(){
  let html = "<table><tr><th>ID</th><th>Amount</th><th>Ref</th></tr>";

  pgaResults.forEach(r=>{
    html += `<tr>
      <td>${r.id}</td>
      <td>${r.amount}</td>
      <td>${r.ref}</td>
    </tr>`;
  });

  html += "</table>";

  document.getElementById("pgaResults").innerHTML = html;
}

/* =====================
   ADMIN
===================== */
function parseAdminData(){
  const text = document.getElementById("adminInputText").value;
  const lines = text.split("\n");

  adminResults = [];

  lines.forEach(l=>{
    if(l.includes(",")){
      const p = l.split(",");
      adminResults.push({
        bank:p[0],
        id:p[1],
        name:p[2],
        amount:p[3]
      });
    }
  });

  renderAdmin();
}

function renderAdmin(){
  let html = "<table><tr><th>Bank</th><th>ID</th><th>Name</th><th>Amount</th></tr>";

  adminResults.forEach(r=>{
    html += `<tr>
      <td>${r.bank}</td>
      <td>${r.id}</td>
      <td>${r.name}</td>
      <td>${r.amount}</td>
    </tr>`;
  });

  html += "</table>";

  document.getElementById("adminResults").innerHTML = html;
}

function copyAdminResults(){
  const text = adminResults.map(r=>`${r.id}\t${r.amount}`).join("\n");
  navigator.clipboard.writeText(text);
}

/* =====================
   CASHBACK SIMPLE
===================== */
function handleCashbackFileSelect(e){
  const file = e.target.files[0];
  const reader = new FileReader();

  reader.onload = function(ev){
    const lines = ev.target.result.split("\n");
    cashbackResults = [];

    for(let i=1;i<lines.length;i++){
      const c = lines[i].split(",");
      if(c.length>=2){
        cashbackResults.push({
          id:c[0],
          loss:c[1]
        });
      }
    }

    renderCashback();
  }

  reader.readAsText(file);
}

function renderCashback(){
  let html = "<table><tr><th>ID</th><th>Loss</th></tr>";

  cashbackResults.forEach(r=>{
    html += `<tr>
      <td>${r.id}</td>
      <td>${r.loss}</td>
    </tr>`;
  });

  html += "</table>";

  document.getElementById("cashbackResults").innerHTML = html;
}