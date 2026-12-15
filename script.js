const forma = document.querySelector("#xizmat-form");
const nomInput = document.querySelector("#nom");
const kategoriyaSelect = document.querySelector("#kategoriya");
const shifokorSelect = document.querySelector("#shifokor");
const narxInput = document.querySelector("#narx");

const qidiruv = document.querySelector("#qidiruv");
const filtr = document.querySelector("#filtr");
const hisob = document.querySelector("#hisob");
const boshXabar = document.querySelector("#bosh-xabar");
const royxat = document.querySelector("#royxat");

const spinnerBlok = document.querySelector("#spinner-blok");
const xatoBlok = document.querySelector("#xato-blok");
const xatoMatn = document.querySelector("#xato-matn");
const qaytaBtn = document.querySelector("#qayta-btn");
const xatoSinashBtn = document.querySelector("#xato-sinash-btn");

const XIZMATLAR_URL = "xizmatlar.json";
const SHIFOKORLAR_URL = "shifokorlar.json";
function kartaYarat(nomi, kategoriya, narx, shifokor) {
    const karta = document.createElement("article");
    karta.className = "card";
    karta.dataset.kategoriya = kategoriya;

    const sarlavha = document.createElement("h3");
    sarlavha.textContent = nomi;

    const bolim = document.createElement("p");
    bolim.textContent = "Bo'lim: " + kategoriya;

    const shifokorMatni = document.createElement("p");
    shifokorMatni.textContent = "Shifokor: " + shifokor;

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
    karta.appendChild(shifokorMatni);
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
function spinnerKorsat() {
    spinnerBlok.hidden = false;
}

function spinnerYashir() {
    spinnerBlok.hidden = true;
}

function xatoKorsat(matn) {
    xatoMatn.textContent = matn;
    xatoBlok.hidden = false;
}

function xatoYashir() {
    xatoBlok.hidden = true;
}
function kutish(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}
async function malumotYukla(url) {
    const javob = await fetch(url);
    if (!javob.ok) {
        throw new Error(`HTTP xatosi: ${javob.status} (${url})`);
    }

    return await javob.json();   
}
function shifokorniTop(shifokorlar, id) {
    for (const shifokor of shifokorlar) {
        if (shifokor.id === id) {
            return shifokor;
        }
    }
    return null;
}
async function sahifaniYukla(xizmatUrl = XIZMATLAR_URL, shifokorUrl = SHIFOKORLAR_URL) {
    spinnerKorsat();
    xatoYashir();

    try {
        await kutish(800);
        const [xizmatlar, shifokorlar] = await Promise.all([
            malumotYukla(xizmatUrl),
            malumotYukla(shifokorUrl)
        ]);
        royxat.textContent = "";
        shifokorSelect.textContent = "";
        const belgilanmagan = document.createElement("option");
        belgilanmagan.value = "Belgilanmagan";
        belgilanmagan.textContent = "Belgilanmagan";
        shifokorSelect.appendChild(belgilanmagan);

        for (const shifokor of shifokorlar) {
            const variant = document.createElement("option");
            variant.value = shifokor.ism;
            variant.textContent = shifokor.ism + " (" + shifokor.mutaxassislik + ")";
            shifokorSelect.appendChild(variant);
        }
        for (const xizmat of xizmatlar) {
            const shifokor = shifokorniTop(shifokorlar, xizmat.shifokorId);
            const ism = shifokor ? shifokor.ism : "Belgilanmagan";
            royxat.appendChild(kartaYarat(xizmat.nomi, xizmat.kategoriya, xizmat.narx, ism));
        }

        filtrlash();

    } catch (xato) {
        royxat.textContent = "";
        hisob.textContent = "";
        xatoKorsat("Ma'lumotni yuklab bo'lmadi. " + xato.message);

    } finally {
        spinnerYashir();
    }
}

qaytaBtn.addEventListener("click", () => {
    sahifaniYukla();
});
xatoSinashBtn.addEventListener("click", () => {
    sahifaniYukla("data/yoq-fayl.json", SHIFOKORLAR_URL);
});
forma.addEventListener("submit", (e) => {
    e.preventDefault();

    const karta = kartaYarat(
        nomInput.value.trim(),
        kategoriyaSelect.value,
        narxInput.value,
        shifokorSelect.value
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
function eventLoopDemo() {
    console.log(1);
    setTimeout(() => console.log(2), 0);
    Promise.resolve().then(() => console.log(3));
    console.log(4);
}

eventLoopDemo();
sahifaniYukla();