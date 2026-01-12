let carrello = [];
let totale = 0;

function aggiungiAlCarrello(nome, prezzo) {
    carrello.push({ nome, prezzo });
    totale += prezzo;
    aggiornaCarrello();
}

function aggiornaCarrello() {
    const lista = document.getElementById("lista-carrello");
    lista.innerHTML = "";

    carrello.forEach(item => {
        const li = document.createElement("li");
        li.textContent = `${item.nome} - €${item.prezzo}`;
        lista.appendChild(li);
    });

    document.getElementById("totale").textContent = `Totale: €${totale}`;
}

function paga(metodo) {
    let messaggio = "";

    if (metodo === "carta") {
        messaggio = "Reindirizzamento al pagamento con carta (es. Stripe)...";
    } else if (metodo === "paypal") {
        messaggio = "Reindirizzamento a PayPal...";
    } else if (metodo === "rate") {
        messaggio = "Richiesta pagamento a rate (es. Klarna/Scalapay)...";
    }

    document.getElementById("messaggio-pagamento").textContent = messaggio;
}
