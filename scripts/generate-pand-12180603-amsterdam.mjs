// ARTIS · Klein bouwwerk bij de zuidpoort (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";
import { closeRoofContacts } from "./stationsomgeving.mjs";
import { dome, hull, prism } from "./efteling-kit.mjs";

const survey = {
  id: "0363100012180603",
  origin: [123130.0,486378.14],
  groundHeight: 43.579,
  groundSamplePoints: [[1.319,-1.989],[1.716,-1.725],[0.921,-2.252]],
  groundNapM: 0.589,
  parts: [
  {
    vertices: [
      [0.473,0.473,-0.55],
      [-0.823,0.242,-0.55],
      [-1.031,-0.179,-0.55],
      [-1.367,0.329,-0.55],
      [0.129,1.322,-0.55],
      [-0.823,0.242,4.4106],
      [0.473,0.473,4.4405],
      [0.129,1.322,4.4421],
      [-1.367,0.329,4.4],
      [-1.031,-0.179,4.4018],
    ],
    faces: [
      [1,2,3],
      [1,4,0],
      [4,1,3],
      [5,1,0],
      [0,6,5],
      [4,7,6],
      [6,0,4],
      [8,3,2],
      [2,9,8],
      [1,5,9],
      [9,2,1],
      [3,8,4],
      [7,4,8],
      [5,6,7],
      [8,9,5],
      [5,7,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
];

// De plaats op het terrein, de contour en de kap zijn per pand bepaald. Voor de zichtbare zijden zijn de openingen vereenvoudigd op basis van de beschikbare gevelbreedte en dakvoet. Hoge uitschieters van boomkronen zijn afgevlakt. De dakhoogte onder het gebladerte is een schatting.
const details = [
];
const building = rokinBuilding({
  ...closeRoofContacts(survey, details),
  ring: [[0.9,0.16],[-0.72,0.45],[-0.9,-0.45],[0.9,-0.45],[0.9,0.16]],
});
facades.forEach((face, i) => {
  const side = building.wall(2 * i, 2 * i + 1);
  const { bays, storeys, entrance, margin, depth, bands, arch, pilasters } = face;
  const pitch = (side.width - 2 * margin) / bays;
  for (const [j, [low, high, ratio]] of storeys.entries()) {
    for (let k=0; k<bays; k++) {
      const door = j === 0 && k === entrance;
      const x = margin + (k + 0.5) * pitch;
      side.opening(x, pitch * ratio, door ? 0.12 : low, high, depth, j ? 0 : arch);
    }
  }
  for(const z of bands) side.band(margin, side.width-margin, z-.52, z, .24);
  if(pilasters) side.pilasters(pilasters, .58, storeys.at(-1)[1]+.23, .62);
});
await building.save(
  "pand-12180603-amsterdam",
  "ARTIS · Klein bouwwerk bij de zuidpoort (Amsterdam)",
  "ARTIS · Klein bouwwerk bij de zuidpoort in Amsterdam. De plaats op het terrein, de contour en de kap zijn per pand bepaald. Voor de zichtbare zijden zijn de openingen vereenvoudigd op basis van de beschikbare gevelbreedte en dakvoet. Hoge uitschieters van boomkronen zijn afgevlakt. De dakhoogte onder het gebladerte is een schatting.",
  ["https://monumentenregister.cultureelerfgoed.nl/complexen/518277","https://www.artis.nl/media/lzdmmth0/capaciteiten-en-tarieven-2025.pdf","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
);
