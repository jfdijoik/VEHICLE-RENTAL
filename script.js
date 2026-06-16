let customers =
JSON.parse(localStorage.getItem("customers")) || [];

let vehicles =
JSON.parse(localStorage.getItem("vehicles")) || [];

displayCustomers();
displayVehicles();

function saveCustomers(){
localStorage.setItem(
"customers",
JSON.stringify(customers)
);
}

function saveVehicles(){
localStorage.setItem(
"vehicles",
JSON.stringify(vehicles)
);
}

/* CUSTOMER */

function addCustomer(){

let customer={
id:customerId.value,
name:customerName.value,
phone:phone.value,
license:license.value
};

customers.push(customer);

saveCustomers();
displayCustomers();

alert("Trigger Fired : Customer Added");
}

function displayCustomers(){

let table=document.getElementById("customerTable");

table.innerHTML="";

customers.forEach((c,index)=>{

table.innerHTML+=`
<tr>
<td>${c.id}</td>
<td>${c.name}</td>
<td>${c.phone}</td>
<td>${c.license}</td>

<td>

<button class="edit"
onclick="editCustomer(${index})">
Update
</button>

<button class="delete"
onclick="deleteCustomer(${index})">
Delete
</button>

</td>
</tr>
`;

});

}

function editCustomer(index){

let name=prompt(
"Enter New Name",
customers[index].name
);

if(name){

customers[index].name=name;

saveCustomers();

displayCustomers();

alert("Customer Updated");
}
}

function deleteCustomer(index){

if(confirm("Delete Customer?")){

customers.splice(index,1);

saveCustomers();

displayCustomers();

alert("Customer Deleted");
}
}

/* VEHICLE */

function addVehicle(){

let vehicle={

id:vehicleId.value,
model:model.value,
type:type.value,
price:price.value,
status:status.value

};

vehicles.push(vehicle);

saveVehicles();

displayVehicles();

alert("Trigger Fired : Vehicle Added");
}

function displayVehicles(){

let table=document.getElementById("vehicleTable");

table.innerHTML="";

vehicles.forEach((v,index)=>{

table.innerHTML+=`

<tr>

<td>${v.id}</td>
<td>${v.model}</td>
<td>${v.type}</td>
<td>${v.price}</td>
<td>${v.status}</td>

<td>

<button class="edit"
onclick="editVehicle(${index})">
Update
</button>

<button class="delete"
onclick="deleteVehicle(${index})">
Delete
</button>

</td>

</tr>

`;

});

}

function editVehicle(index){

let status=prompt(
"Enter New Status",
vehicles[index].status
);

if(status){

vehicles[index].status=status;

saveVehicles();

displayVehicles();

alert("Vehicle Updated");
}
}

function deleteVehicle(index){

if(confirm("Delete Vehicle?")){

vehicles.splice(index,1);

saveVehicles();

displayVehicles();

alert("Vehicle Deleted");
}
}

/* STORED PROCEDURE SIMULATION */

function availableVehicles(){

let count=0;

vehicles.forEach(v=>{

if(v.status.toLowerCase()=="available"){
count++;
}

});

document.getElementById("result").innerHTML=
"Available Vehicles : " + count;

}
