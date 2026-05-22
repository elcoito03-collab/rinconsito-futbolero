document.getElementById("formMundial").addEventListener("submit", function (event) {
    event.preventDefault();

    let nombre = document.getElementById("nombre").value;
    let correo = document.getElementById("correo").value;
    let asiento = document.getElementById("asiento").value;
    let boletos = document.getElementById("boletos").value;

    alert("¡Felicidades " + nombre + "! Has comprado " + boletos +
        " boletos tipo " + asiento + ". Disfruta tu viaje al Mundial 🎉⚽");
});
