import './style.scss';

const xizmatlar = [
  { nomi: 'EKG', narx: 80000 },
  { nomi: 'Exo-KG', narx: 150000 },
  { nomi: 'Kardiolog maslahati', narx: 100000 }
];

let jami = 0;
let royxat = '';

for (let i = 0; i < xizmatlar.length; i++) {
  jami = jami + xizmatlar[i].narx;
  royxat = royxat + '<li>' + xizmatlar[i].nomi + ' - ' + xizmatlar[i].narx + " so'm</li>";
}

document.getElementById('app').innerHTML =
  '<h1>Kardiologiya va tibbiy diagnostika markazi</h1>' +
  '<ul>' + royxat + '</ul>' +
  '<p class="jami">Jami: ' + jami + " so'm</p>";