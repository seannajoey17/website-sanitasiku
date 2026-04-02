// ================= FAVORITE SYSTEM =================
document.querySelectorAll(".products .fa-heart").forEach((icon, index) => {
    let favs = JSON.parse(localStorage.getItem("favorites")) || [];

    // Load favorite state
    if (favs.includes(index)) {
        icon.classList.add("active");
    }

    icon.addEventListener("click", (e) => {
        e.preventDefault();
        icon.classList.toggle("active");

        let favs = JSON.parse(localStorage.getItem("favorites")) || [];

        if (icon.classList.contains("active")) {
            favs.push(index);
        } else {
            favs = favs.filter(i => i !== index);
        }

        localStorage.setItem("favorites", JSON.stringify(favs));
    });
});


// ================= CART SYSTEM =================
let cartCount = localStorage.getItem("cartCount") || 0;
document.getElementById("cart-count").innerText = cartCount;

document.querySelectorAll(".cart-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
        e.preventDefault();
        cartCount++;
        localStorage.setItem("cartCount", cartCount);
        document.getElementById("cart-count").innerText = cartCount;

        alert("Produk berhasil ditambahkan ke keranjang 🛒");
    });
});

// BUKA LOGIN KETIKA ICON USER DIKLIK
document.getElementById("userIcon").onclick = function(e){
    e.preventDefault();
    document.getElementById("loginModal").style.display = "flex";
};

// TUTUP LOGIN
document.getElementById("closeLogin").onclick = function(){
    document.getElementById("loginModal").style.display = "none";
};

// LOGIN FAKE
document.getElementById("loginBtn").onclick = function(){
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if(user && pass){
        localStorage.setItem("login", "true");
        document.getElementById("loginStatus").innerText = "Login berhasil!";
        setTimeout(() => {
            document.getElementById("loginModal").style.display = "none";
        }, 1000);
    } else {
        document.getElementById("loginStatus").innerText = "Isi username & password!";
    }
};

const popup = document.getElementById("loginPopup");
const closeBtn = document.getElementById("closeLogin");
const loginBtn = document.getElementById("loginBtn");
const userIcon = document.querySelector(".fa-user"); // icon user kamu

userIcon.onclick = () => {
  popup.style.display = "flex";
};

closeBtn.onclick = () => {
  popup.style.display = "none";
};

loginBtn.onclick = () => {
  alert("Login berhasil (simulasi)");
  popup.style.display = "none";
};

loginBtn.addEventListener("click", function(e){
  e.preventDefault(); // cegah reload
  alert("Login simulasi");
});
