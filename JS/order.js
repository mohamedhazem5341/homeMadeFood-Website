function renderConfirmOrder() {
  let showOrderItem = document.getElementById("showOrderItem");
  let showTotalPrice = document.getElementById("showTotalPrice");
  let itemsAmount = 0;
  let priceBT = 0;
  let priceAT = 0;

  confirmOrder.forEach((confirmItem) => {
    ourMenu.forEach((item) => {
      if (item.id === confirmItem.item) {
        let itemPrice = item.price;
        let divTemp = `
    <article class="itemMenuStyle" data-type="${item.category}" data-itemId="${item.id}">
    <div class="itemImg">
      <img src="/images/pancakes 2.webp" alt="" />
    </div>
    <div class="itemMenuInfo">
    <h1>${item.name}</h1>
    <h2>${item.price}$</h2>
    <h3>${item.description}</h3>
    </div>
    </article>
    `;
        itemsAmount++;
        priceBT += Number(itemPrice);
        taxCalc = (priceBT * tax).toFixed(2);
        shipmentCalc = (priceBT * shipment).toFixed(2);

        let totalPriceTemp = `
    <article class="totalInfo">
    <div class="priceInfo">
    <h3>Items Amount: ${itemsAmount}</h3>
    <h3>Tax: ${Math.round(tax * 100)}%</h3>
    <h3>Tax Price: ${taxCalc}$</h3>
    <h3>Shipment: ${shipmentCalc}$</h3>
    <h3>Price Before Tax: ${priceBT}$</h3>
    <h2>Total Price: ${priceBT + Number(taxCalc) + Number(shipmentCalc)}$</h2>
    </div>

    <div class="totalBtns">
    <button onclick="confirmClicked()">Confirm</button>
    <button onclick="cancelClicked()">Cancel</button>
    </div>
    </article>
    `;
        showOrderItem.innerHTML += divTemp;
        showTotalPrice.innerHTML = totalPriceTemp;
      }
    });
  });
}
 
function confirmClicked() {
  console.log("your food will be on your lamp in 10min")
}

function cancelClicked() {
  window.location.href = "/pages/menu.html";
  confirmOrder = [];
  localStorage.setItem("confirmOrder", JSON.stringify(confirmOrder));
}
renderConfirmOrder();
