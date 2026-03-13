function getdatMoney(){

    const FEEFEE = 50.00;
    const TICKET = 250;

    let qty = Number(document.getElementById("tixInput").value);

    let subby = TICKET * qty;
    let total = subby + FEEFEE;

    document.getElementById("subtotal").innerHTML = "₱" + subby.toFixed(2);
    document.getElementById("totr").innerHTML = "₱" + total.toFixed(2);

}