// Filtro
const filtros = document.querySelectorAll(".filtro");
const itens = document.querySelectorAll(".item");

filtros.forEach(btn => {
  btn.addEventListener("click", () => {
    filtros.forEach(b => b.classList.remove("ativo"));
    btn.classList.add("ativo");
    const cat = btn.dataset.cat;

    itens.forEach(item => {
      if (cat === "all" || item.dataset.cat === cat) {
        item.style.display = "block";
      } else {
        item.style.display = "none";
      }
    });
  });
});

// Modal
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modal-img");
const close = document.getElementById("close");

document.querySelectorAll(".item img").forEach(img => {
  img.addEventListener("click", () => {
    modal.style.display = "flex";
    modalImg.src = img.src;
  });
});

close.addEventListener("click", () => {
  modal.style.display = "none";
});

modal.addEventListener("click", e => {
  if (e.target === modal) modal.style.display = "none";
});
