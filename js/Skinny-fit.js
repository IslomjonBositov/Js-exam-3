const basket = document.querySelector(".basket");
const basketBox = document.querySelector(".basket-products");

function toggle() {
  basket.classList.toggle("basket-visible");
}

document.querySelectorAll(".buying").forEach((btn) => {
  btn.addEventListener("click", function () {
    const product = this.closest(".product");
    // console.log(product.innerHTML);
    const name = product.querySelector(".product-name").textContent;
    const price = product.querySelector(".product-price").textContent;
    const img = product.querySelector("a img").src;

    const item = document.createElement("div");
    item.classList.add("basket-item");
    item.innerHTML = `
    <img src="${img}" style="width:60px;  border-radius: 8px;"/>
    <div style="width: 100px; height: 50px;">
      <p style="font-size: 13px; font-weight: 700;">${name}</p>
      <p style="font-size: 12px; color: #555;">${price}</p>
      <del style="display: none;"></del>
    </div>
    <button onclick="this.parentElement.remove()" style="margin-left: auto; background: red; color: white; border: none; border-radius: 50%; width: 22px; height: 22px; cursor: pointer;">✕</button>`;
    basketBox.appendChild(item);
    basket.classList.add("basket-visible");
  });
});
