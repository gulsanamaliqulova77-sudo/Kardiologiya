
import { Shifokor, jamiNarx } from "./modellar.js";
import { markaz } from "./api.js";

const royxat = document.querySelector("#royxat");
const hisob = document.querySelector("#hisob");
const boshXabar = document.querySelector("#bosh-xabar");
const statistika = document.querySelector("#statistika");
const spinnerBlok = document.querySelector("#spinner-blok");
const xatoBlok = document.querySelector("#xato-blok");
const xatoMatn = document.querySelector("#xato-matn");
const shifokorSelect = document.querySelector("#shifokor");
const footerMatn = document.querySelector("#footer-matn");
export const spinnerKorsat = () => { spinnerBlok.hidden = false; };
export const spinnerYashir = () => { spinnerBlok.hidden = true; };
export const xatoYashir = () => { xatoBlok.hidden = true; };

export const xatoKorsat = (matn) => {
    xatoMatn.textContent = matn;
    xatoBlok.hidden = false;
};

export function markazMalumotiniKorsat() {
    const { nomi, manzil: { shahar, kocha } } = markaz;

    const mamlakat = markaz.manzil?.mamlakat ?? "O'zbekiston";

    footerMatn.textContent = `© 2026 ${nomi}. Manzil: ${shahar}, ${kocha}, ${mamlakat}. Tel: ${markaz.telefon}`;
}
const tugmaYarat = (klass, matn) => {
    const tugma = document.createElement("button");
    tugma.type = "button";
    tugma.className = klass;
    tugma.textContent = matn;
    return tugma;
};

function kartaYarat(xizmat) {
    const { id, nomi, kategoriya, shifokor } = xizmat;

    const karta = document.createElement("article");
    karta.className = "card";
    karta.dataset.id = id;

    const sarlavha = document.createElement("h3");
    sarlavha.textContent = nomi;
    karta.appendChild(sarlavha);
    const satrlar = [
        `Bo'lim: ${kategoriya}`,
        `Shifokor: ${shifokor}`,
        `Narx: ${xizmat.narxMatni()}`,
        `Muddat: ${xizmat.muddat()}`
    ];

    for (const satr of satrlar) {
        const p = document.createElement("p");
        p.textContent = satr;
        karta.appendChild(p);
    }

    karta.appendChild(tugmaYarat("tahrir-btn", "Tahrirlash"));
    karta.appendChild(tugmaYarat("ochirish-btn", "O'chirish"));

    return karta;
}

export function royxatniChiz(xizmatlar) {
    royxat.textContent = "";
    for (const xizmat of xizmatlar) {
        royxat.appendChild(kartaYarat(xizmat));
    }
}

export function hisobniKorsat(jami, korinadigan) {
    hisob.textContent = `Jami ${jami} ta xizmat, ko'rsatilmoqda: ${korinadigan} ta`;
    boshXabar.hidden = korinadigan > 0;
}
export function statistikaniKorsat(xizmatlar, shifokorlar) {
    if (xizmatlar.length === 0) {
        statistika.textContent = "";
        return;
    }
    const [birinchi, ...qolgan] = xizmatlar;
    const jami = jamiNarx(...xizmatlar.map((x) => x.narx));

    const eng = Shifokor.engTajribali(shifokorlar);

    statistika.textContent =
        `Birinchi xizmat: ${birinchi.nomi} (yana ${qolgan.length} ta xizmat bor). ` +
        `Jami narx: ${jami} so'm. ` +
        `Eng tajribali shifokor: ${eng?.tavsif() ?? "ma'lumot yo'q"}.`;
}
export function shifokorSelectniToldir(shifokorlar) {
    shifokorSelect.textContent = "";

    const belgilanmagan = document.createElement("option");
    belgilanmagan.value = "Belgilanmagan";
    belgilanmagan.textContent = "Belgilanmagan";
    shifokorSelect.appendChild(belgilanmagan);

    for (const { ism, mutaxassislik } of shifokorlar) {
        const variant = document.createElement("option");
        variant.value = ism;
        variant.textContent = `${ism} (${mutaxassislik})`;
        shifokorSelect.appendChild(variant);
    }
}
export function tozalash() {
    royxat.textContent = "";
    hisob.textContent = "";
    statistika.textContent = "";
    boshXabar.hidden = true;
}