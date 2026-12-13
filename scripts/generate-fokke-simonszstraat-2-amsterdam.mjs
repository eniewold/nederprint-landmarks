// Fokke Simonszstraat 2 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168488",
  origin: [121232.58,485950.84],
  groundHeight: 43.879,
  groundSamplePoints: [[0.77,4.782],[-0.539,4.992],[2.08,4.572],[0.936,5.819]],
  groundNapM: 0.889,
  parts: [
  {
    vertices: [
      [2.068,-3.865,-0.55],
      [-3.169,-3.026,-0.55],
      [-2.062,3.882,-0.55],
      [3.176,3.042,-0.55],
      [2.233,-2.841,-0.55],
      [-2.977,-1.825,-0.55],
      [-2.977,-1.825,14.708],
      [-2.977,-1.825,14.28],
      [2.233,-2.841,14.219],
      [2.233,-2.841,14.678],
      [3.176,3.042,14.339],
      [-2.062,3.882,14.379],
      [-3.169,-3.026,11.663],
      [2.068,-3.865,11.984],
    ],
    faces: [
      [4,0,1],
      [3,5,2],
      [5,3,4],
      [5,4,1],
      [9,7,8],
      [7,9,6],
      [3,10,8],
      [8,4,3],
      [9,8,10],
      [7,2,5],
      [7,6,11],
      [2,7,11],
      [2,11,10],
      [10,3,2],
      [12,5,1],
      [5,12,7],
      [12,1,0],
      [0,13,12],
      [4,8,13],
      [13,0,4],
      [6,9,10],
      [10,11,6],
      [13,8,7],
      [7,12,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.176,3.029],[-2.063,3.869]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.35,3.23,0.575],[4.31,6.67,0.575],[7.68,10.05,0.575],[11.06,13.42,0.575]],
    depth: 0.41,
    arch: 0,
    crown: 14.34,
    sill: false,
    ledge: 3.92,
  },
];

await canalBuilding(survey, facades, {
  slug: "fokke-simonszstraat-2-amsterdam",
  name: "Fokke Simonszstraat 2 (Amsterdam)",
  description: "Fokke Simonszstraat 2 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_00852/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002892?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
