<!DOCTYPE html>
<html>
<head>
    <title>Warung Online - Menu</title>
    <link rel="stylesheet" href="style.css">
    <script src="script.js"></script>
</head>
<body>
<div class="container">
<h2>📌 Daftar Menu</h2>

<div class="menu-card">
    <img src="img/miegoreng.jpg">
    <h3>Mie Goreng</h3>
    <p>Rp 15.000</p>
    <button onclick="addToCart(1)">Tambah ke Keranjang</button>
</div>

<div class="menu-card">
    <img src="img/nasigoreng.jpg">
    <h3>Nasi Goreng</h3>
    <p>Rp 20.000</p>
    <button onclick="addToCart(2)">Tambah ke Keranjang</button>
</div>

<div class="menu-card">
    <img src="img/coffee.jpg">
    <h3>Coffee</h3>
    <p>Rp 12.000</p>
    <button onclick="addToCart(3)">Tambah ke Keranjang</button>
</div>

<br><br>
<a class="btn" href="cart.php">🛒 Lihat Keranjang</a>
</div>
</body>
</html>