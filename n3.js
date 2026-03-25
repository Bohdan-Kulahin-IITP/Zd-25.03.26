function changeColor() {
    document.body.style.background = "#000";
}

function resetColor() {
    document.body.style.background = "#111";
}

function addItem() {
    let ul = document.getElementById("list");

    let li = document.createElement("li");
    li.textContent = "Innowacyjne systemy bezpieczeństwa";

    ul.appendChild(li);
}

function validateForm() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;

    if (name === "" || email === "") {
        alert("Wypełnij wszystkie pola!");
        return false;
    }

    alert("Wiadomość wysłana!");
    return true;
}

document.addEventListener("DOMContentLoaded", () => {
    console.log("Volvo site loaded");

    let cards = document.querySelectorAll(".card");

    cards.forEach(card => {
        card.addEventListener("mouseover", () => {
            card.style.transform = "scale(1.05)";
        });

        card.addEventListener("mouseout", () => {
            card.style.transform = "scale(1)";
        });
    });
});