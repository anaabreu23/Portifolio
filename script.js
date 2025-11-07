function tema() {
  const check = document.getElementById("check");

  if (check.checked) {
    localStorage.setItem("tema", "escuro");
    document.body.classList.add("dark");
  } else {
    localStorage.setItem("tema", "claro");
    document.body.classList.remove("dark");
  }
}

window.onload = () => {
  const valor = localStorage.getItem("tema");
  const check = document.getElementById("check");

  if (valor === "escuro") {
    document.body.classList.add("dark");
    check.checked = true;
  } else {
    document.body.classList.remove("dark");
    check.checked = false;
  }
};
