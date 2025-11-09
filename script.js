window.onload = function() {
    console.log("Stranica FK Željezničar je učitana!");
};

function pokaziAlert() {
    alert("Ovo je običan alert! 💙⚽");
}

function promijeniBojuHeadera() {
    var header = document.querySelector('header');
    
    if (header.classList.contains('bg-primary')) {
        header.classList.remove('bg-primary');
        header.classList.add('bg-dark');
    } else {
        header.classList.remove('bg-dark');
        header.classList.add('bg-primary');
    }
}

function dodajBadge() {
    var badge = document.createElement('span');
    badge.className = 'badge bg-success ms-2';
    badge.textContent = 'NOVO!';
    
    var naslov = document.querySelector('h1');
    naslov.appendChild(badge);
}

function dodajProgressBar() {
    var progressHTML = `
        <div class="progress mt-3">
            <div class="progress-bar" style="width: 75%">75% - Podrška navijača!</div>
        </div>
    `;
    
    var main = document.querySelector('main');
    main.insertAdjacentHTML('beforeend', progressHTML);
}

function dodajKarticu() {
    var karticaHTML = `
        <div class="card mt-3" style="width: 18rem;">
            <div class="card-body">
                <h5 class="card-title">FK Željezničar</h5>
                <p class="card-text">Najbolji klub u BiH! 💙</p>
                <button class="btn btn-primary" onclick="pokaziAlert()">Klikni me</button>
            </div>
        </div>
    `;
    
    var main = document.querySelector('main');
    main.insertAdjacentHTML('beforeend', karticaHTML);
}

function promijeniNaslov() {
    var naslov = document.querySelector('h1');
    naslov.className = 'text-success'; 
    naslov.textContent = '💙 VOLIMO PLAVE! 💙';
}

function dodajListu() {
    var listaHTML = `
        <ul class="list-group mt-3">
            <li class="list-group-item">Prvenstvo Jugoslavije 1972</li>
            <li class="list-group-item">Prvenstvo BiH 2001</li>
            <li class="list-group-item">Kup BiH 2000, 2011</li>
        </ul>
    `;
    
    var main = document.querySelector('main');
    main.insertAdjacentHTML('beforeend', listaHTML);
}

function provjeriFormu() {
    var ime = document.querySelector('input[name="ime"]').value;
    var prezime = document.querySelector('input[name="prezime"]').value;
    var email = document.querySelector('input[name="email"]').value;
    
    if (ime === "" || prezime === "" || email === "") {
        pokaziGresku("Molimo popunite IME, PREZIME i EMAIL! ❌");
        return false; 
    } else {
        
        pokaziUspjeh("Hvala " + ime + " " + prezime + "! Poruka je uspješno poslana! ✅");
        
        document.querySelector('form').reset();
        return false; 
    }
}

function pokaziUspjeh(poruka) {
    var alertHTML = `
        <div class="alert alert-success alert-dismissible fade show mt-3" role="alert">
            <strong>Uspeh!</strong> ${poruka}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>
    `;
    
    var forma = document.querySelector('form');
    forma.insertAdjacentHTML('afterend', alertHTML);
}

  
function pokaziGresku(poruka) {
    var alertHTML = `
        <div class="alert alert-danger alert-dismissible fade show mt-3" role="alert">
            <strong>Greška!</strong> ${poruka}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>
    `;
    
    var forma = document.querySelector('form');
    forma.insertAdjacentHTML('afterend', alertHTML);
}