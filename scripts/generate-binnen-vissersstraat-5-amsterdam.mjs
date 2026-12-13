// Binnen Vissersstraat 5 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179499",
  origin: [121356.14,488082.65],
  groundHeight: 44.118,
  groundSamplePoints: [[-4.052,2.614],[-4.488,1.852],[-3.617,3.376],[-4.964,3.135]],
  groundNapM: 1.128,
  parts: [
  {
    vertices: [
      [-3.751,0.415,-0.55],
      [-2.009,3.463,-0.55],
      [3.872,-0.541,-0.55],
      [1.847,-3.395,-0.55],
      [-2.009,3.463,9.643],
      [-3.751,0.415,9.624],
      [3.872,-0.541,9.632],
      [1.847,-3.395,9.614],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,1,0],
      [1,5,4],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [2,6,7],
      [7,3,2],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.009,3.468],[-3.751,0.42]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.81,3.7,0.72],[4.78,6.55,0.58],[7.44,9.22,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 9.59,
    sill: true,
    ledge: 3.94,
  },
];

await canalBuilding(survey, facades, {
  slug: "binnen-vissersstraat-5-amsterdam",
  name: "Binnen Vissersstraat 5 (Amsterdam)",
  description: "Binnen Vissersstraat 5 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_02685/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002943?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
