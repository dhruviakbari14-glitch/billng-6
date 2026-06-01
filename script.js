let billData = {};

let grandTotal = 0;

let editIndex = null;

/* TOGGLE MENU */

function toggleMenu(){

    let menu =
    document.getElementById("menuBox");

    if(menu.style.display == "block"){

        menu.style.display = "none";

    }else{

        menu.style.display = "block";
    }
}

/* ADD ITEM */

function addDirectItem(itemName, price){

    if(billData[itemName]){

        billData[itemName].qty += 1;

        billData[itemName].total += price;

    }else{

        billData[itemName] = {

            qty:1,
            price:price,
            total:price
        };
    }

    updateBill();
}

/* REMOVE ITEM */

function removeItem(itemName){

    if(billData[itemName]){

        billData[itemName].qty -= 1;

        billData[itemName].total -=
        billData[itemName].price;

        if(billData[itemName].qty <= 0){

            delete billData[itemName];
        }

        updateBill();
    }
}

/* UPDATE BILL */

function updateBill(){

    let billBody =
    document.getElementById("billBody");

    billBody.innerHTML = "";

    grandTotal = 0;

    for(let item in billData){

        let row = `
        <tr>

            <td>${item}</td>

            <td>
            ${billData[item].qty}
            </td>

            <td>
            ₹${billData[item].price}
            </td>

            <td>
            ₹${billData[item].total}
            </td>

            <td>

                <button
                class="remove-btn"
                onclick="removeItem('${item}')">

                Remove

                </button>

            </td>

        </tr>
        `;

        billBody.innerHTML += row;

        grandTotal +=
        billData[item].total;
    }

    document.getElementById(
    "grandTotal").innerText =
    grandTotal;
}

/* SAVE BILL */

function saveBill(){

    if(Object.keys(billData).length === 0){

        alert("Please Add Items First");

        return;
    }

    let tableNo =
    document.getElementById(
    "tableNumber").value;

    let savedBills =
    JSON.parse(
    localStorage.getItem(
    "restaurantBills")) || [];

    let currentBill = {

        table: tableNo,

        items: {...billData},

        total: grandTotal,

        paid:false,

        date:
        new Date().toISOString()
    };

    /* UPDATE EXISTING BILL */

    if(editIndex !== null){

        savedBills[editIndex] =
        currentBill;

    }else{

        savedBills.push(currentBill);
    }

    localStorage.setItem(

    "restaurantBills",

    JSON.stringify(savedBills)

    );

    alert("Bill Saved Successfully");

    /* RESET */

    billData = {};

    grandTotal = 0;

    editIndex = null;

    updateBill();

    /* CLEAR TEMP STORAGE */

    localStorage.removeItem(
    "currentBill"
    );

    localStorage.removeItem(
    "editIndex"
    );

    localStorage.removeItem(
    "currentTable"
    );
}

/* LOAD OLD BILL */

window.onload = function(){

    let oldBill =
    JSON.parse(
    localStorage.getItem(
    "currentBill"
    ));

    let oldIndex =
    localStorage.getItem(
    "editIndex"
    );

    let oldTable =
    localStorage.getItem(
    "currentTable"
    );

    /* LOAD PREVIOUS BILL */

    if(oldBill){

        billData = oldBill;

        updateBill();
    }

    /* LOAD EDIT INDEX */

    if(oldIndex !== null){

        editIndex =
        Number(oldIndex);
    }

    /* AUTO SELECT TABLE */

    if(oldTable){

        document.getElementById(
        "tableNumber"
        ).value = oldTable;
    }
}