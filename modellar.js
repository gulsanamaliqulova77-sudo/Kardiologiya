
export function jamiNarx(...narxlar) {
    let jami = 0;
    for (const narx of narxlar) {
        jami += narx;
    }
    return jami;
}
export class Xizmat {
    static yaratilganSoni = 0;
    constructor(id, nomi, kategoriya, narx, shifokor = "Belgilanmagan") {
        this.id = id;
        this.nomi = nomi;
        this.kategoriya = kategoriya;
        this.narx = narx;
        this.shifokor = shifokor;
        Xizmat.yaratilganSoni++;
    }
    narxMatni() {
        return `${this.narx} so'm`;
    }
    muddat() {
        return "Navbat bo'yicha qabul";
    }
    nomniOzgartir(yangiNom) {
        this.nomi = yangiNom;
    }
    static yarat({ id, nomi, kategoriya, narx, shifokor }) {
        if (kategoriya === "Diagnostika") {
            return new DiagnostikaXizmati(id, nomi, narx, shifokor);
        }
        if (kategoriya === "Laboratoriya") {
            return new LaboratoriyaXizmati(id, nomi, narx, shifokor);
        }
        return new Xizmat(id, nomi, kategoriya, narx, shifokor);
    }
    static narxBoyichaSaralash(xizmatlar) {
        return [...xizmatlar].sort((a, b) => a.narx - b.narx);
    }
}
export class DiagnostikaXizmati extends Xizmat {
    constructor(id, nomi, narx, shifokor) {
        super(id, nomi, "Diagnostika", narx, shifokor);
    }
    muddat() {
        return "Natija tekshiruvdan keyin beriladi";
    }
}

export class LaboratoriyaXizmati extends Xizmat {
    constructor(id, nomi, narx, shifokor) {
        super(id, nomi, "Laboratoriya", narx, shifokor);
    }

    muddat() {
        return "Natija tahlildan keyin beriladi";
    }
    narxMatni() {
        return super.narxMatni() + " (tahlil)";
    }
}
export class Shifokor {
    constructor(id, ism, mutaxassislik, tajriba) {
        this.id = id;
        this.ism = ism;
        this.mutaxassislik = mutaxassislik;
        this.tajriba = tajriba;
    }

    tavsif() {
        return `${this.ism} (${this.mutaxassislik}, ${this.tajriba} yil tajriba)`;
    }
    static engTajribali(shifokorlar) {
        const maksimum = Math.max(...shifokorlar.map((s) => s.tajriba));   // spread
        return shifokorlar.find((s) => s.tajriba === maksimum);
    }
}