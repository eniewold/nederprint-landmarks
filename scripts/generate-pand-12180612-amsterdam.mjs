// ARTIS · Noordoostelijk bijgebouw bij De Volharding (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";
import { closeRoofContacts } from "./stationsomgeving.mjs";
import { dome, hull, prism } from "./efteling-kit.mjs";

const survey = {
  id: "0363100012180612",
  origin: [123103.39,486560.62],
  groundHeight: 43.846,
  groundSamplePoints: [[-2.208,-3.846],[-0.435,-4.866],[-3.98,-2.827],[-2.731,-4.757]],
  groundNapM: 0.856,
  parts: [
  {
    vertices: [
      [4.797,0.797,-0.55],
      [4.756,0.712,-0.55],
      [5.039,0.555,-0.55],
      [2.007,-4.717,-0.55],
      [-5.084,-0.638,-0.55],
      [-2.007,4.71,-0.55],
      [-4.069,-1.222,-0.55],
      [-2.867,3.216,-0.55],
      [4.797,0.797,4.334],
      [-2.007,4.71,4.273],
      [-4.069,-1.222,4.241],
      [2.007,-4.717,4.295],
      [5.039,0.555,4.335],
      [4.756,0.712,4.333],
      [-5.084,-0.638,5.0819],
      [-4.069,-1.222,5.0712],
      [-2.867,3.216,4.261],
      [-2.867,3.216,5.0824],
      [-2.443,3.109,5.0785],
      [-2.443,3.109,4.266],
    ],
    faces: [
      [1,2,3],
      [7,6,4],
      [1,7,5],
      [5,0,1],
      [6,1,3],
      [6,7,1],
      [5,9,0],
      [8,0,9],
      [10,6,3],
      [3,11,10],
      [1,13,2],
      [12,2,13],
      [2,12,11],
      [11,3,2],
      [10,4,6],
      [10,15,14],
      [4,10,14],
      [0,8,13],
      [13,1,0],
      [16,5,7],
      [5,16,9],
      [16,7,4],
      [16,14,17],
      [14,16,4],
      [16,17,18],
      [18,19,16],
      [19,18,15],
      [15,10,19],
      [17,14,15],
      [15,18,17],
      [9,16,19],
      [13,8,19],
      [11,12,13],
      [19,10,13],
      [9,19,8],
      [11,13,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.041,0.558],[-2.005,4.714]],
    storeys: [[0.62,3.81,0.66]],
    bays: 2,
    arch: 0.64,
    entrance: 1,
    margin: 0.44,
    depth: 0.4,
    bands: [4.08],
    pilasters: 0,
  },
  {
    line: [[-5.086,-0.642],[2.004,-4.721]],
    storeys: [[0.62,3.79,0.66]],
    bays: 2,
    arch: 0.64,
    entrance: -1,
    margin: 0.44,
    depth: 0.4,
    bands: [4.06],
    pilasters: 0,
  },
  {
    line: [[-2.005,4.714],[-5.086,-0.642]],
    storeys: [[0.62,3.8,0.66]],
    bays: 2,
    arch: 0.64,
    entrance: -1,
    margin: 0.44,
    depth: 0.4,
    bands: [4.07],
    pilasters: 0,
  },
  {
    line: [[2.004,-4.721],[5.041,0.558]],
    storeys: [[0.62,3.83,0.66]],
    bays: 2,
    arch: 0.64,
    entrance: -1,
    margin: 0.44,
    depth: 0.4,
    bands: [4.1],
    pilasters: 0,
  },
];

// De plaats op het terrein, de contour en de kap zijn per pand bepaald. Voor de zichtbare zijden zijn de openingen vereenvoudigd op basis van de beschikbare gevelbreedte en dakvoet. Hoge uitschieters van boomkronen zijn afgevlakt. De dakhoogte onder het gebladerte is een schatting.
const details = [
];
const building = rokinBuilding({
  ...closeRoofContacts(survey, details),
  ring: facades.flatMap(({ line }) => line),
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
  "pand-12180612-amsterdam",
  "ARTIS · Noordoostelijk bijgebouw bij De Volharding (Amsterdam)",
  "ARTIS · Noordoostelijk bijgebouw bij De Volharding in Amsterdam. De plaats op het terrein, de contour en de kap zijn per pand bepaald. Voor de zichtbare zijden zijn de openingen vereenvoudigd op basis van de beschikbare gevelbreedte en dakvoet. Hoge uitschieters van boomkronen zijn afgevlakt. De dakhoogte onder het gebladerte is een schatting.",
  ["https://monumentenregister.cultureelerfgoed.nl/complexen/518277","https://www.artis.nl/media/lzdmmth0/capaciteiten-en-tarieven-2025.pdf","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
);
