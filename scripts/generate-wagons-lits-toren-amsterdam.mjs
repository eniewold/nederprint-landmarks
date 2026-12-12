// Wagons-Litstoren · Stationsplein 51–71 · hoogten in m NAP, posities in lokale meters.
// Dakmaten mede uit © 3DBAG by tudelft3d and 3DGI, CC BY 4.0.
import { circle, box, hull, ring3, union } from "./efteling-kit.mjs";
import { stationseiland } from "./stationseiland.mjs";

const { basis, massa, gevel, schrijf } = stationseiland(0.81);

// Capsule met twee halve cirkels in de gemeten richting van de koppen.
const x = -1.36, zuiden = -9.36, noorden = 5.04;
const halfrond = (y, r, fase) => Array.from({ length: 25 }, (_, k) => {
  const a = fase + k * Math.PI / 24;
  return [x + r * Math.cos(a), y + r * Math.sin(a)];
});
const ovaal = r => [...halfrond(zuiden, r, Math.PI), ...halfrond(noorden, r, 0)];

// Kantoorvloer boven de weg. Onder de gebogen uitbouw staan zeven
// ronde kolommen met schuine, in elkaar overgaande printsteunen.
const lijf = hull([...ring3(ovaal(7.84), 3.12), ...ring3(ovaal(7.84), 49.09)]);
const pilaren = [[-7.36, -3.1], [4.64, -3.1]];
for (let k = 0; k < 5; k++) {
  const a = Math.PI + k * Math.PI / 4;
  pilaren.push([x + 5.98 * Math.cos(a), zuiden + 5.98 * Math.sin(a)]);
}
const ondersteuning = pilaren.map(c => {
  const voet = circle(c, 0.79, 24);
  massa.push(hull([...ring3(voet, basis), ...ring3(voet, 3.38)]));
  return hull([...ring3(voet, 3.18), ...ring3(circle(c, 7.61, 24), 11.55)]);
});
const achterbouw = box(-9.78, -0.07, basis, 6.92, 13.26, 48.26);
massa.push(achterbouw.intersect(hull([...ring3(ovaal(7.851), basis - 1), ...ring3(ovaal(7.851), 49.15)])));
massa.push(lijf.intersect(union([
  ...ondersteuning,

  box(-10.2, -18.64, 11.12, 7.64, 13.75, 49.33),
])));

// De galerijranden zijn horizontaal en lopen om beide korte zijden.
for (let i = 0; i < 11; i++) {
  const z = 13.54 + 3.553 * i;
  const rand = ovaal(8.36);
  massa.push(hull([
    ...ring3(ovaal(7.48), z - 1.64),
    ...ring3(rand, z - 0.55),
    ...ring3(rand, z),
  ]));
  for (const [cy, fase] of [[zuiden, Math.PI], [noorden, 0]]) {
    const boog = halfrond(cy, 7.84, fase);
    for (let j = 0; j < 24; j += 3) {
      if (cy === noorden && j === 0) continue;
      const glas = gevel(boog[j], boog[j + 3]);
      glas.venster(glas.breedte / 2, 2.58, z - 3.22, z - 1.59, 0.25);
    }
  }
  gevel([-9.2, noorden], [-9.2, zuiden]).rij(5, z - 3.22, z - 1.59, 0.81, 0.29);
  gevel([6.48, zuiden], [6.48, -0.81]).rij(3, z - 3.22, z - 1.59, 0.78, 0.29);
}

// Verticale liftkern en twee lagere aansluitende blokken aan de oostzijde.
massa.push(box(5.12, -0.77, basis, 12.53, 4.45, 56.39));
massa.push(box(4.79, 4.18, basis, 11.03, 8.29, 52.32));
massa.push(box(-8.64, 7.75, basis, 11.91, 13.34, 7.21));
gevel([5.12, -0.77], [12.53, -0.77]).venster(4.1, 3.27, 8.19, 53.57, 0.42);
const lift = gevel([12.53, -0.77], [12.53, 4.45]);
for (let i = 0; i < 12; i++) lift.venster(2.48, 2.34, 8.12 + i * 3.55, 10.77 + i * 3.55);

// Flauwe tonkap op het installatiedak, opgebouwd uit één boogprofiel.
const profiel = Array.from({ length: 17 }, (_, j) => {
  const y = -9.26 + 1.19 * j;
  return [y, 54.83 - 0.024 * (y - 2.73) ** 2];
});
massa.push(hull([-7.68, 5.05].flatMap(u => [
  [u, -9.26, 48.62], [u, 9.78, 48.62], ...profiel.map(([v, h]) => [u, v, h]),
])));

await schrijf("wagons-lits-toren-amsterdam", {
  name: "Wagons-Litstoren · Stationsplein 51–71",
  origin: [121580.18, 488103.37],
  xAxis: [0.8559893, -0.51699354],
  groundHeight: 43.81,
  groundSamplePoints: [[-11.08, -2.2], [9.56, -2.13], [-11.09, -6.81], [-11.07, 2.41]],
  replacesBuildings: ["NL.IMBAG.Pand.0363100012178503"],
  description: "Ovale kantoortoren naast het Ibis-hotel met een open onderbouw op ronde kolommen, elf doorlopende galerijbanden, een hoge liftkern en een gewelfde dakopbouw. De oorsprong ligt bij het zwaartepunt van de BAG-contour. De lokale X-as wijst parallel aan het spoor naar de stationsentree.",
  sources: [
    "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_03-29-47_02286/equirectangular/panorama_2000.jpg",
    "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_03-29-47_02279/equirectangular/panorama_2000.jpg",
    "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_03-29-47_02289/equirectangular/panorama_2000.jpg",
    "https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_03-29-47_02287/equirectangular/panorama_2000.jpg",
    "https://www.architectuur.org/bouwwerk/663/Ibis_hotel_en_Wagon_Lits_kantoor.html",
    "https://service.pdok.nl/lv/bag/wfs/v2_0",
    "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
    "https://service.pdok.nl/rws/ahn/wcs/v1_0",
    "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012178503",
    "https://docs.3dbag.nl/en/copyright/",
    "https://creativecommons.org/licenses/by/4.0/",
  ],
  attribution: "Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, CC BY 4.0.",
}, "Kantoortoren");
