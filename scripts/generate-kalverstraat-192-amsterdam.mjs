// Kalverstraat 192 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167507",
  origin: [121249.24,486781.69],
  groundHeight: 43.947,
  groundSamplePoints: [[4.039,2.923],[3.408,3.759],[4.671,2.088],[4.877,3.557]],
  groundNapM: 0.957,
  parts: [
  {
    vertices: [
      [1.7,3.785,-0.55],
      [4.228,0.444,-0.55],
      [-1.612,-3.737,-0.55],
      [-4.296,-0.508,-0.55],
      [-3.416,-1.566,-0.55],
      [2.954,2.128,-0.55],
      [2.954,2.128,14.891],
      [1.7,3.785,14.066],
      [4.228,0.444,13.893],
      [-4.296,-0.508,14.447],
      [-3.416,-1.566,14.99],
      [-1.612,-3.737,13.662],
    ],
    faces: [
      [4,3,0],
      [2,5,1],
      [5,2,4],
      [5,4,0],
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
    line: [[4.226,0.438],[1.699,3.78]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.93,0.72],[5.01,7.28,0.58],[8.18,10.45,0.58],[11.35,13.63,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 14.27,
    sill: true,
    ledge: 4.45,
    top: {"center":2.09,"width":3.11,"peak":16.66,"eave":14.12,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "kalverstraat-192-amsterdam",
  name: "Kalverstraat 192 (Amsterdam)",
  description: "Kalverstraat 192 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_01276/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003948?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
