const animationDiv = document.getElementById("animation");

const player = document.createElement("lottie-player");
player.setAttribute("src", "https://assets10.lottiefiles.com/packages/lf20_1pxqjqps.json"); // Beyaz çiçek animasyonu
player.setAttribute("background", "transparent");
player.setAttribute("speed", "1");
player.setAttribute("style", "width: 300px; height: 300px; margin: auto;");
player.setAttribute("autoplay", "");

animationDiv.appendChild(player);

setTimeout(() => {
  document.getElementById("final").style.display = "block";
}, 10000); // 10 saniye sonra mesaj göster
