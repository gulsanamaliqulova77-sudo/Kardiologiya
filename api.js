import { Xizmat, Shifokor } from "./modellar.js";

const XIZMATLAR_URL = "xizmatlar.json";
const SHIFOKORLAR_URL = "shifokorlar.json";
export const markaz = {
    nomi: "Kardiologiya va tibbiy diagnostika markazi",
    manzil: { shahar: "Jizzax shahri", kocha: "Jizzaxlik" },
    telefon: "+998 90 000 00 00"
};
export const kutish = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const malumotYukla = async (url) => {
    const javob = await fetch(url);

    if (!javob.ok) {
        throw new Error(`HTTP xatosi: ${javob.status} (${url})`);
    }

    return await javob.json();
};
export async function malumotlarniOl(xizmatUrl = XIZMATLAR_URL, shifokorUrl = SHIFOKORLAR_URL) {
    await kutish(800);
    const [xizmatMalumot, shifokorMalumot] = await Promise.all([
        malumotYukla(xizmatUrl),
        malumotYukla(shifokorUrl)
    ]);
    const shifokorlar = shifokorMalumot.map(
        ({ id, ism, mutaxassislik, tajriba }) => new Shifokor(id, ism, mutaxassislik, tajriba)
    );

    const xizmatlar = xizmatMalumot.map((malumot) => {
        const { shifokorId, ...xizmatMalumotlari } = malumot;
        const shifokor = shifokorlar.find((s) => s.id === shifokorId);
        const shifokorIsmi = shifokor?.ism ?? "Belgilanmagan";
        return Xizmat.yarat({ ...xizmatMalumotlari, shifokor: shifokorIsmi });
    });

    return { xizmatlar, shifokorlar };
}