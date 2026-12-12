// Nassaukade 150 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012164843",
  origin: [120032.25,487249.92],
  groundHeight: 44.06,
  groundSamplePoints: [[8.332,0.705],[8.458,-0.775],[8.205,2.185],[9.378,0.794]],
  groundNapM: 1.07,
  parts: [
  {
    vertices: [
      [7.24,-2.373,-0.55],
      [-6.709,-3.548,-0.55],
      [-7.251,2.367,-0.55],
      [6.733,3.546,-0.55],
      [-6.709,-3.548,16.875],
      [7.24,-2.373,17.652],
      [6.733,3.546,17.674],
      [-7.251,2.367,16.895],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.24,-2.37],[6.733,3.549]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.89,0.72],[4.97,7.29,0.58],[8.19,10.52,0.58],[11.42,13.74,0.58],[14.64,16.96,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 17.6,
    sill: true,
    ledge: 4.41,
  },
];

await canalBuilding(survey, facades, {
  slug: "nassaukade-150-amsterdam",
  name: "Nassaukade 150",
  description: "De gevel aan de waterzijde is circa 5,94 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_08-56-14_01117/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
