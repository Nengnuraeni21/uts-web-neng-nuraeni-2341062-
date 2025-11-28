// === MENU MAKANAN ===
const products = [
    {id: 1, name: "Mie Goreng", price: 15000, img: "img/miegoreng.jpg"},
    {id: 2, name: "Nasi Goreng", price: 18000, img: "img/nasigoreng.jpg"},
    {id: 3, name: "Coffee", price: 12000, img: "img/coffee.jpg"}

];

// === LOCAL STORAGE ===
function getCart(){ return JSON.parse(localStorage.getItem("cart")) || []; }
function saveCart(cart){ localStorage.setItem("cart", JSON.stringify(cart)); }

// === ADD MENU ===
function addToCart(id){
    let cart=getCart();
    let item=cart.find(a=>a.id==id);
    if(item) item.qty++;
    else cart.push({id,qty:1});
    saveCart(cart);
    alert("Berhasil ditambahkan ke keranjang!");
}

// === UPDATE QTY ===
function changeQty(id,type){
    let cart=getCart();
    let item=cart.find(a=>a.id==id);
    if(type=="plus") item.qty++;
    if(type=="minus" && item.qty>1) item.qty--;
    saveCart(cart);
    loadCartTable();
}

// === HAPUS ITEM ===
function removeItem(id){
    saveCart(getCart().filter(a=>a.id!=id));
    loadCartTable();
}

// === TAMPIL CART ===
function loadCartTable(){
    if(!document.getElementById("cart-list")) return;
    let cart=getCart(), html="", total=0;

    cart.forEach(c=>{
        let p=products.find(x=>x.id==c.id);
        let sub=p.price*c.qty; total+=sub;
        html+=`
        <tr>
            <td>${p.name}</td>
            <td>
                <button onclick="changeQty(${p.id},'minus')">-</button>
                ${c.qty}
                <button onclick="changeQty(${p.id},'plus')">+</button>
            </td>
            <td>Rp ${p.price.toLocaleString()}</td>
            <td>Rp ${sub.toLocaleString()}</td>
            <td><button class='btn-red' onclick="removeItem(${p.id})">Hapus</button></td>
        </tr>`;
    });

    document.getElementById("cart-list").innerHTML = html;
    document.getElementById("total").innerText="Rp "+total.toLocaleString();
}

// === CHECKOUT PAGE ===
function loadTotal(){
    if(!document.getElementById("pay")) return;
    let total=0;
    getCart().forEach(c=>{
        let p=products.find(x=>x.id==c.id);
        total+=p.price*c.qty;
    });
    document.getElementById("pay").innerText="Rp "+total.toLocaleString();
}
window.onload=()=>{loadCartTable();loadTotal();}