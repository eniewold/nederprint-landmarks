// Korte Keizersstraat 11 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171315",
  origin: [122025.32,487148.01],
  groundHeight: 44.806,
  groundSamplePoints: [[4.252,3.954],[3.225,4.941],[5.279,2.967],[4.979,4.711]],
  groundNapM: 1.816,
  parts: [
  {
    vertices: [
      [1.263,4.953,-0.55],
      [5.369,1.007,-0.55],
      [-1.261,-4.941,-0.55],
      [-5.372,-1.032,-0.55],
      [-3.224,-3.075,-0.55],
      [3.749,2.564,-0.55],
      [3.749,2.564,13.728],
      [1.263,4.953,11.966],
      [5.369,1.007,12.509],
      [-5.372,-1.032,12.192],
      [-3.224,-3.075,13.706],
      [-1.261,-4.941,12.238],
    ],
    faces: [
      [0,4,3],
      [4,0,5],
      [5,1,2],
      [4,5,2],
      [0,7,5],
      [6,5,7],
      [5,6,8],
      [8,1,5],
      [3,9,7],
      [7,0,3],
      [9,3,4],
      [4,10,9],
      [11,2,1],
      [1,8,11],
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
    line: [[-5.371,-1.031],[-1.261,-4.941]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.38,0.608],[4.46,6.33,0.58],[7.23,9.1,0.58],[10.0,11.88,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 12.52,
    sill: true,
    ledge: 3.9,
  },
  {
    line: [[5.37,1.007],[1.263,4.954]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.38,0.61],[4.46,6.33,0.58],[7.23,9.1,0.58],[10.0,11.88,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "korte-keizersstraat-11-amsterdam",
  name: "Korte Keizersstraat 11 (Amsterdam)",
  description: "Korte Keizersstraat 11 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_00951/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004074?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
