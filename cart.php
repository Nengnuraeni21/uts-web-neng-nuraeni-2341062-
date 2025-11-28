<!DOCTYPE html>
<html>
<head>
    <title>Keranjang Pesanan</title>
    <link rel="stylesheet" href="style.css">
    <script src="script.js"></script>
</head>
<body>
<div class="container">
<h2>🛒 Keranjang Belanja</h2>

<table>
<tr><th>Menu</th><th>Jumlah</th><th>Harga</th><th>Subtotal</th><th>Aksi</th></tr>
<tbody id="cart-list"></tbody>
</table>

<div class="total-box">
<h3>Total Bayar: <span id="total"></span></h3>
</div>
<br>

<a class="btn" href="checkout.php">Checkout</a>
<a class="btn-grey btn" href="index.php">Tambah Pesanan</a>
</div>
</body>
</html>