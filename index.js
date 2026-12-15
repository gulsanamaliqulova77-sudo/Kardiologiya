import { Xizmat } from "./modellar.js";
import { malumotlarniOl } from "./api.js";
import {
    spinnerKorsat, spinnerYashir, xatoKorsat, xatoYashir,
    markazMalumotiniKorsat, royxatniChiz, hisobniKorsat,
    statistikaniKorsat, shifokorSelectniToldir, tozalash
} from "./ui.js";

const forma = document.querySelector("#xizmat-form");
const qidiruv = document.querySelector("#qidiruv");
const filtr = document.querySelector("#filtr");
const royxat = document.querySelector("#royxat");
const qaytaBtn = document.querySelector("#qayta-btn");
const xatoSinashBtn = document.querySelector("#xato-sinash-btn");
const saralashBtn = document.querySelector("#saralash-btn");
let xizmatlar = [];
let shifokorlar = [];
const ekranniYangila = () => {
    const matn = qidiruv.value.trim().toLowerCase();
    const bolim = filtr.value;
    const korinadigan = xizmatlar.filter(
        ({ nomi, kategoriya }) =>
            nomi.toLowerCase().includes(matn) &&
            (bolim === "hammasi" || kategoriya === bolim)
    );

    royxatniChiz(korinadigan);
    hisobniKorsat(xizmatlar.length, korinadigan.length);
    statistikaniKorsat(xizmatlar, shifokorlar);
};
async function sahifaniYukla(...urllar) {
    spinnerKorsat();
    xatoYashir();

    try {
        ({ xizmatlar, shifokorlar } = await malumotlarniOl(...urllar));

        shifokorSelectniToldir(shifokorlar);
        ekranniYangila();
        destrukturizatsiyaDemosi();

    } catch (xato) {
        xizmatlar = [];
        shifokorlar = [];
        tozalash();
        xatoKorsat(`Ma'lumotni yuklab bo'lmadi. ${xato.message}`);

    } finally {
        spinnerYashir();
    }
}
qidiruv.addEventListener("input", ekranniYangila);
filtr.addEventListener("change", ekranniYangila);

saralashBtn.addEventListener("click", () => {
    xizmatlar = Xizmat.narxBoyichaSaralash(xizmatlar); 
    ekranniYangila();
});

qaytaBtn.addEventListener("click", () => sahifaniYukla());
xatoSinashBtn.addEventListener("click", () => sahifaniYukla("yoq-fayl.json"));

forma.addEventListener("submit", (e) => {
    e.preventDefault();
    const { nom, kategoriya, shifokor, narx } = Object.fromEntries(new FormData(forma));
    const standart = { kategoriya: "Qabul", shifokor: "Belgilanmagan" };
    const keyingiId = Math.max(0, ...xizmatlar.map((x) => x.id)) + 1;

    const yangi = Xizmat.yarat({
        ...standart,
        id: keyingiId,
        nomi: nom.trim(),
        kategoriya,
        shifokor,
        narx: Number(narx)
    });

    xizmatlar.push(yangi);

    forma.reset();
    forma.querySelector("#nom").focus();
    ekranniYangila();
});
royxat.addEventListener("click", (e) => {
    const karta = e.target.closest(".card");

    if (!karta) {
        return;
    }

    const id = Number(karta.dataset.id);

    if (e.target.classList.contains("ochirish-btn")) {
        xizmatlar = xizmatlar.filter((x) => x.id !== id);
        ekranniYangila();
    }

    if (e.target.classList.contains("tahrir-btn")) {
        const xizmat = xizmatlar.find((x) => x.id === id);
        const yangiNom = prompt("Yangi nomni kiriting:", xizmat.nomi);

        if (yangiNom !== null && yangiNom.trim() !== "") {
            xizmat.nomniOzgartir(yangiNom.trim());   // class metodi
            ekranniYangila();
        }
    }
});
function destrukturizatsiyaDemosi() {
    console.log("--- Destructuring, Spread, Rest namunalari ---");
    const { nomi, narx } = xizmatlar[0];
    console.log(`1) Obyekt: ${nomi} - ${narx} so'm`);
    const [birinchi, ikkinchi, ...boshqalar] = xizmatlar;
    console.log(`2) Massiv: ${birinchi.nomi}, ${ikkinchi.nomi} va yana ${boshqalar.length} ta`);
    const chegirmali = { ...xizmatlar[0], narx: xizmatlar[0].narx * 0.9 };
    console.log(`3) Spread: asl narx ${xizmatlar[0].narx}, chegirmali narx ${chegirmali.narx}`);
    const hammasi = [...xizmatlar.slice(0, 2), ...xizmatlar.slice(-2)];
    console.log(`4) Birlashtirilgan massiv uzunligi: ${hammasi.length}`);
    console.log(`5) Xizmat class idan yaratilgan obyektlar soni: ${Xizmat.yaratilganSoni}`);
}
markazMalumotiniKorsat();
sahifaniYukla();