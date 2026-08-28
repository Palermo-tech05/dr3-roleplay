function buyProduct(name, price) {
    document.getElementById("productName").innerText =
        "شراء: " + name;

    document.getElementById("productPrice").innerText =
        "السعر: " + price;

    document.getElementById("popup").classList.add("active");
}

function closePopup() {
    document.getElementById("popup").classList.remove("active");
}

function copyIP() {
    const ip = "mtasa://142.132.203.47:19210";

    navigator.clipboard.writeText(ip);

    alert("تم نسخ IP السيرفر!");
}

/* عدد اللاعبين مؤقتاً */

let players = 0;

setInterval(() => {
    if (players < 47) {
        players++;
    }

    document.getElementById("players").innerText = players;

}, 50);