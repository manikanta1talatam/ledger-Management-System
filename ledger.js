let farmers = [];
let ledgerEntries = [];

document.getElementById("addFarmerBtn")
  .addEventListener("click", addFarmer);

document.getElementById("addEntryBtn")
  .addEventListener("click", addEntry);

  //Add Farmer Function
function addFarmer() {
  const name = document.getElementById("farmerName").value;

  if (name === "") {
    alert("Enter farmer name");
    return;
  }

  farmers.push({
    id: Date.now(),
    name: name
  });

  updateFarmerDropdown();
  alert("Farmer Added");
}

//Add Entry Function
function addEntry() {
  const farmerId = document.getElementById("farmerSelect").value;
  const date = document.getElementById("date").value;
  const grain = document.getElementById("grain").value;
  const quantity = Number(document.getElementById("quantity").value);
  const price = Number(document.getElementById("price").value);
  const type = document.getElementById("type").value;

  if (!farmerId || !date || !quantity || !price) {
    alert("Please fill all fields");
    return;
  }

  const amount = quantity * price;

  const entry = {
    farmerId,
    date,
    grain,
    quantity,
    price,
    amount,
    type
  };

  ledgerEntries.push(entry);
  updateLedgerTable();
}

//Update Ledger Table Function

function updateLedgerTable() {
  const tbody = document.getElementById("ledgerBody");
  tbody.innerHTML = "";

  let balance = 0;

  ledgerEntries.forEach(entry => {

    if (entry.type === "purchase") {
      balance += entry.amount;
    } else {
      balance -= entry.amount;
    }

    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${getFarmerName(entry.farmerId)}</td>
      <td>${entry.date}</td>
      <td>${entry.grain}</td>
      <td>${entry.quantity}</td>
      <td>${entry.price}</td>
      <td>${entry.amount}</td>
      <td>${entry.type}</td>
      <td>${balance}</td>
    `;

    tbody.appendChild(row);
  });
}

//get Farmer Name

function getFarmerName(id) {
  const farmer = farmers.find(f => f.id == id);
  return farmer ? farmer.name : "";
}

function updateFarmerDropdown() {
  const select = document.getElementById("farmerSelect");
  select.innerHTML = "";

  farmers.forEach(farmer => {
    const option = document.createElement("option");
    option.value = farmer.id;
    option.textContent = farmer.name;
    select.appendChild(option);
  });
}
