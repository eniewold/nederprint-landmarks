// Plantage Westermanlaan 5 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180970",
  origin: [122661.33,486485.77],
  groundHeight: 43.322,
  groundSamplePoints: [[5.931,-3.397],[5.016,-4.994],[6.847,-1.8],[6.842,-3.92]],
  groundNapM: 0.332,
  parts: [
  {
    vertices: [
      [-2.928,5.919,-0.55],
      [6.589,0.466,-0.55],
      [2.926,-5.922,-0.55],
      [-6.591,-0.476,-0.55],
      [-1.618,-3.321,-0.55],
      [2.063,3.059,-0.55],
      [2.063,3.059,15.558],
      [-2.928,5.919,9.807],
      [6.589,0.466,10.475],
      [-6.591,-0.476,9.748],
      [-1.618,-3.321,15.477],
      [2.926,-5.922,10.373],
    ],
    faces: [
      [4,3,0],
      [5,1,2],
      [5,4,0],
      [4,5,2],
      [0,7,5],
      [6,5,7],
      [5,6,8],
      [8,1,5],
      [9,0,3],
      [0,9,7],
      [9,3,4],
      [4,10,9],
      [1,8,11],
      [11,2,1],
      [11,4,2],
      [4,11,10],
      [7,9,10],
      [10,6,7],
      [11,8,6],
      [6,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.929,-5.92],[6.591,0.468]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.96,0.565],[5.04,7.18,0.565],[8.08,10.22,0.565]],
    depth: 0.41,
    arch: 0.35,
    crown: 10.86,
    sill: true,
    ledge: 4.48,
  },
  {
    line: [[-2.925,5.92],[-6.589,-0.475]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.7,0.566],[4.78,6.74,0.566],[7.64,9.61,0.566]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "plantage-westermanlaan-5-amsterdam",
  name: "Plantage Westermanlaan 5 (Amsterdam)",
  description: "Plantage Westermanlaan 5 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_01582/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004542?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
