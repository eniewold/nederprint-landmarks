// Utrechtsestraat 25 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178959",
  origin: [121682.55,486434.97],
  groundHeight: 44.511,
  groundSamplePoints: [[-3.767,-0.929],[-4.003,-0.021],[-3.531,-1.837],[-4.783,-1.193]],
  groundNapM: 1.521,
  parts: [
  {
    vertices: [
      [2.939,-1.234,-0.55],
      [-1.989,-2.416,-0.55],
      [-2.931,1.215,-0.55],
      [1.999,2.398,-0.55],
      [-1.126,1.648,-0.55],
      [2.427,0.745,-0.55],
      [-1.055,-2.192,-0.55],
      [2.939,-1.234,11.516],
      [2.427,0.745,13.562],
      [-1.126,1.648,12.575],
      [-1.126,1.648,11.485],
      [-2.931,1.215,12.562],
      [-1.092,-0.2,12.328],
      [-1.092,-0.2,13.49],
      [-1.109,0.753,12.456],
      [1.999,2.398,11.645],
      [-1.989,-2.416,12.055],
      [-1.055,-2.192,12.062],
      [-1.055,-2.192,11.546],
      [-1.066,-1.58,12.144],
    ],
    faces: [
      [4,3,5],
      [5,0,6],
      [6,1,2],
      [6,4,5],
      [4,6,2],
      [5,8,7],
      [7,0,5],
      [2,11,10],
      [10,4,2],
      [9,10,11],
      [12,13,14],
      [9,14,10],
      [4,10,3],
      [15,3,10],
      [3,15,5],
      [8,5,15],
      [16,2,1],
      [2,16,11],
      [18,19,17],
      [13,12,19],
      [7,6,0],
      [6,7,18],
      [18,1,6],
      [18,17,16],
      [1,18,16],
      [14,13,15],
      [15,10,14],
      [8,15,13],
      [8,13,7],
      [18,7,19],
      [19,7,13],
      [9,11,14],
      [12,14,11],
      [17,19,16],
      [16,12,11],
      [12,16,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.932,1.226],[-1.989,-2.405]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.25,4.12,0.72],[5.2,7.76,0.58],[8.66,11.22,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 12.14,
    sill: true,
    ledge: 4.92,
  },
];

await canalBuilding(survey, facades, {
  slug: "utrechtsestraat-25-amsterdam",
  name: "Utrechtsestraat 25 (Amsterdam)",
  description: "Utrechtsestraat 25 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_02345/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005179?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
