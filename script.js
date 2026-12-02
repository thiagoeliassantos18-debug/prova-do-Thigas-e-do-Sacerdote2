let g = [0, 0, 0, 0];

function sortear() {
    let i = Math.floor(Math.random() * 4);
    g[i]++;
    document.getElementById("g" + i).innerText = "Grupo " + (i + 1) + ": " + g[i];

    if (g[i] == 10) {
        alert("Grupo " + (i + 1) + " venceu!");
        document.getElementById("btn").disabled = true;
    }
}