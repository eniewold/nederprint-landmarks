// Anjeliersstraat 488–502 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174730",
  origin: [120406.84,487797.59],
  groundHeight: 43.798,
  groundSamplePoints: [[2.378,-6.811],[4.571,-6.049],[0.186,-7.574],[2.723,-7.803]],
  groundNapM: 0.808,
  parts: [
  {
    vertices: [
      [-6.304,4.021,-0.55],
      [2.516,7.032,-0.55],
      [5.834,-2.731,-0.55],
      [6.323,-4.022,-0.55],
      [-2.446,-7.071,-0.55],
      [-5.315,1.177,-0.55],
      [3.181,5.075,-0.55],
      [-6.304,4.021,5.874],
      [-5.315,1.177,7.973],
      [3.181,5.075,11.052],
      [3.181,5.075,7.309],
      [-5.315,1.177,11.067],
      [5.834,-2.731,11.109],
      [-2.446,-7.071,11.128],
      [2.516,7.032,5.869],
      [6.323,-4.022,11.119],
    ],
    faces: [
      [6,0,1],
      [2,3,4],
      [0,6,5],
      [5,2,4],
      [2,5,6],
      [7,0,5],
      [5,8,7],
      [8,11,9],
      [9,10,8],
      [10,9,12],
      [2,6,10],
      [10,12,2],
      [8,5,4],
      [8,13,11],
      [13,8,4],
      [0,7,14],
      [14,1,0],
      [15,4,3],
      [4,15,13],
      [2,12,3],
      [15,3,12],
      [1,14,6],
      [10,6,14],
      [11,13,12],
      [12,9,11],
      [15,12,13],
      [7,8,10],
      [10,14,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.45,-7.061],[6.32,-4.011]],
    margin: 0.44,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,2.59,0.553],[3.78,5.32,0.553],[6.33,7.88,0.553],[8.89,10.44,0.553]],
    depth: 0.41,
    arch: 0,
    crown: 11.08,
    sill: false,
    ledge: 3.11,
  },
  {
    line: [[2.513,7.043],[-6.308,4.032]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,2.82,0.555],[4.01,5.55,0.555]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "anjeliersstraat-488502-amsterdam",
  name: "Anjeliersstraat 488–502 (Amsterdam)",
  description: "Anjeliersstraat 488–502 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_01093/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002718?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
