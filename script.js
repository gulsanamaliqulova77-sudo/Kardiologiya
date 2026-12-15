<<<<<<< HEAD
const forma = document.querySelector("#xizmat-form");
const nomInput = document.querySelector("#nom");
const kategoriyaSelect = document.querySelector("#kategoriya");
const narxInput = document.querySelector("#narx");

const qidiruv = document.querySelector("#qidiruv");
const filtr = document.querySelector("#filtr");
const hisob = document.querySelector("#hisob");
const boshXabar = document.querySelector("#bosh-xabar");
const royxat = document.querySelector("#royxat");

const boshlangich = [
    { nomi: "Kardiolog ko'rigi", kategoriya: "Qabul", narx: 150000},
    { nomi: "Elektrokardiogramma (EKG)", kategoriya: "Diagnostika", narx: 80000 },
    { nomi: "Exokardiografiya (ExoKG)", kategoriya: "Diagnostika", narx: 180000 },
    { nomi: "Umumiy qon tahlili", kategoriya: "Laboratoriya", narx: 60000 },
    { nomi: "Lipidogramma", kategoriya: "Laboratoriya", narx: 95000 }

];

document.addEventListener("keydown", (e) => {
    if (e.key === "g" || e.key === "G") {
        document.body.classList.toggle("dark");
    }
});

function kartaYarat(nomi, kategoriya, narx) {
    const karta = document.createElement("article");
    karta.className = "card";
    karta.dataset.kategoriya = kategoriya;

    const sarlavha = document.createElement("h3");
    sarlavha.textContent = nomi;

    const bolim = document.createElement("p");
    bolim.textContent = "Bo'lim: " + kategoriya;

    const narxMatni = document.createElement("p");
    narxMatni.textContent = "Narx: " + narx + " so'm";

    const tahrirBtn = document.createElement("button");
    tahrirBtn.type = "button";
    tahrirBtn.className = "tahrir-btn";
    tahrirBtn.textContent = "Tahrirlash";

    const ochirBtn = document.createElement("button");
    ochirBtn.type = "button";
    ochirBtn.className = "ochirish-btn";
    ochirBtn.textContent = "O'chirish";

    karta.appendChild(sarlavha);
    karta.appendChild(bolim);
    karta.appendChild(narxMatni);
    karta.appendChild(tahrirBtn);
    karta.appendChild(ochirBtn);

    return karta;
}

function hisobniYangila() {
    const hammasi = document.querySelectorAll(".card");
    let korinadigan = 0;

    for (const karta of hammasi) {
        if (karta.style.display !== "none") {
            korinadigan++;
        }
    }

    hisob.textContent = "Jami " + hammasi.length + " ta xizmat, ko'rsatilmoqda: " + korinadigan + " ta";
    boshXabar.hidden = korinadigan > 0;
}

function filtrlash() {
    const matn = qidiruv.value.trim().toLowerCase();
    const tanlangan = filtr.value;

    for (const karta of document.querySelectorAll(".card")) {
        const nomi = karta.querySelector("h3").textContent.toLowerCase();

        const matnMos = nomi.includes(matn);
        const bolimMos = tanlangan === "hammasi" || karta.dataset.kategoriya === tanlangan;

        if (matnMos && bolimMos) {
            karta.style.display = "";
        } else {
            karta.style.display = "none";
        }
    }

    hisobniYangila();
}

qidiruv.addEventListener("input", filtrlash);
filtr.addEventListener("change", filtrlash);

forma.addEventListener("submit", (e) => {
    e.preventDefault();

    const karta = kartaYarat(
        nomInput.value.trim(),
        kategoriyaSelect.value,
        narxInput.value
    );
    royxat.appendChild(karta);

    forma.reset();
    nomInput.focus();
    filtrlash();
});

royxat.addEventListener("click", (e) => {
    const karta = e.target.closest(".card");

    if (!karta) {
        return;
    }
    if (e.target.classList.contains("ochirish-btn")) {
        karta.remove();
        hisobniYangila();
    }
    if (e.target.classList.contains("tahrir-btn")) {
        const sarlavha = karta.querySelector("h3");
        const yangiNom = prompt("Yangi nomni kiriting:", sarlavha.textContent);
        if (yangiNom !== null && yangiNom.trim() !== "") {
            sarlavha.textContent = yangiNom.trim();
            filtrlash();
        }
    }
});

for (const xizmat of boshlangich) {
    royxat.appendChild(kartaYarat(xizmat.nomi, xizmat.kategoriya, xizmat.narx));
}
hisobniYangila();
=======
let bosim1 = 120;
let bosim2 = bosim1;
bosim2 = 140;
console.log(`bosim1 = ${bosim1}, bosim2 = ${bosim2}`); 

let bemorA = { ism: "Ali", bosim: 150 };
let bemorB = bemorA;
bemorB.bosim = 120;
console.log(bemorA.bosim); 

let bemorC = { ...bemorA };
bemorC.bosim = 130;
console.log(bemorA.bosim); 
>>>>>>> 9174d42e1f3683020271399f8052e23494540d67
