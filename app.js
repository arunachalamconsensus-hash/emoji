document.getElementById("generate").onclick = () => {
  const emoji = document.getElementById("emoji").value || "🎨";
  const count = parseInt(document.getElementById("count").value) || 1;
  const size = parseInt(document.getElementById("size").value) || 40;
  const artboard = document.getElementById("artboard");


  for (let i = 0; i < count; i++) {
    const span = document.createElement("span");
    span.className = "emoji";
    span.textContent = emoji;
    span.style.fontSize = `${size}px`;
    artboard.appendChild(span);
  }
};
