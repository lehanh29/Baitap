// Được gọi khi người dùng di chuột vào hoặc focus một hình ảnh.
function update(previewPic) {
  console.log("Sự kiện update đã được kích hoạt!");
  console.log("Alt:", previewPic.alt);
  console.log("Source:", previewPic.src);

  const preview = document.getElementById("image");
  preview.textContent = previewPic.alt;
  preview.style.backgroundImage = `url("${previewPic.src}")`;
  preview.style.color = "white";
  preview.style.textShadow = "0 2px 5px rgba(0,0,0,.9)";
}

// Được gọi khi người dùng đưa chuột ra ngoài hoặc bỏ focus.
function undo() {
  const preview = document.getElementById("image");
  preview.style.backgroundImage = "none";
  preview.textContent = "Di chuột qua một hình ảnh bên dưới để hiển thị ở đây.";
  preview.style.color = "#172033";
  preview.style.textShadow = "none";
}
