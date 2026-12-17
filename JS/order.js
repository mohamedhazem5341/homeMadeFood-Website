function renderConfirmOrder() {
  let showOrderItem = document.getElementById("showOrderItem");
  let showTotalPrice = document.getElementById("showTotalPrice");
  let itemsAmount = 0;
  let priceBT = 0;
  let priceAT = 0;

  confirmOrder.forEach((confirmItem) => {
    ourMenu.forEach((item) => {
      if (item.id === confirmItem.item) {
        let itemPrice = item.price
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
        priceBT = itemPrice +++ priceBT;
        priceAT = (priceBT * tax)
        let totalPriceTemp = `
    <article>
    <div>
    <h3>Items Amount: ${itemsAmount}</h3>
    <h3>Price Before Tax: ${priceBT}</h3>
    <h3>Price After Tax: ${priceBT}</h3>
    <h3></h3>
      
      
    </div>
    <div>
    <button>Confirm</button>
    <button>Cancel</button>
    </div>
    </article>
    `;
        showOrderItem.innerHTML += divTemp;
        showTotalPrice.innerHTML = totalPriceTemp;
      }
    });
  });
}
renderConfirmOrder();
