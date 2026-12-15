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