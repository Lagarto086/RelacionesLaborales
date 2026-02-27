document.addEventListener("DOMContentLoaded", function () {
  const rows = document.querySelectorAll("tbody tr");
  const totalElement = document.getElementById("totalCreditos");
  const extraInput = document.getElementById("extraCreditos");
  const progressBar = document.getElementById("progressBar");
  const progressPercent = document.getElementById("progressPercent");
  const resetBtn = document.getElementById("resetBtn");

  // Calcular total máximo posible
  let totalMaximo = 0;
  rows.forEach((row) => {
    const creditCell = row.querySelector(".credit-cell");
    totalMaximo += parseInt(creditCell.textContent);
  });

  // ================= CARGAR =================
  function cargarEstados() {
    const estadosGuardados =
      JSON.parse(localStorage.getItem("estadosFilas")) || [];

    rows.forEach((row, index) => {
      const state = estadosGuardados[index] ?? 0;
      row.dataset.state = state;
      aplicarColor(row, state);
    });

    const extraGuardado = localStorage.getItem("extraCreditos") || 0;
    extraInput.value = extraGuardado;

    actualizarTotal();
  }

  // ================= GUARDAR =================
  function guardarEstados() {
    const estados = [];

    rows.forEach((row) => {
      estados.push(parseInt(row.dataset.state));
    });

    localStorage.setItem("estadosFilas", JSON.stringify(estados));
    localStorage.setItem("extraCreditos", extraInput.value || 0);
  }

  // ================= COLORES =================
  function aplicarColor(row, state) {
    if (state === 0) {
      row.style.backgroundColor = "white";
      row.style.color = "black";
    } else if (state === 1) {
      row.style.backgroundColor = "#3498db";
      row.style.color = "white";
    } else if (state === 2) {
      row.style.backgroundColor = "#2ecc71";
      row.style.color = "white";
    }
  }

  // ================= ACTUALIZAR TOTAL =================
  function actualizarTotal() {
    let total = 0;

    rows.forEach((row) => {
      if (row.dataset.state == "2") {
        const creditCell = row.querySelector(".credit-cell");
        total += parseInt(creditCell.textContent);
      }
    });

    const extra = parseInt(extraInput.value) || 0;
    total += extra;

    // Animación número
    totalElement.style.transform = "scale(1.2)";
    setTimeout(() => {
      totalElement.style.transform = "scale(1)";
    }, 150);

    totalElement.textContent = total;

    actualizarProgreso(total);
  }

  // ================= PROGRESO =================
  function actualizarProgreso(totalActual) {
    let porcentaje = (totalActual / totalMaximo) * 100;
    if (porcentaje > 100) porcentaje = 100;

    progressBar.style.width = porcentaje + "%";
    progressPercent.textContent = Math.round(porcentaje) + "%";
  }

  // ================= EVENTOS =================

  rows.forEach((row) => {
    row.addEventListener("click", function () {
      let state = parseInt(this.dataset.state || 0);
      state = (state + 1) % 3;
      this.dataset.state = state;

      aplicarColor(this, state);
      actualizarTotal();
      guardarEstados();
    });
  });

  extraInput.addEventListener("input", function () {
    actualizarTotal();
    guardarEstados();
  });

  resetBtn.addEventListener("click", function () {
    if (confirm("¿Seguro que querés resetear todo el progreso?")) {
      localStorage.removeItem("estadosFilas");
      localStorage.removeItem("extraCreditos");

      rows.forEach((row) => {
        row.dataset.state = 0;
        aplicarColor(row, 0);
      });

      extraInput.value = 0;
      actualizarTotal();
    }
  });

  cargarEstados();
});
