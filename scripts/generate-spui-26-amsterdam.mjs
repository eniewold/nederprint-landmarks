// Spui 26 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171819",
  origin: [121052.13,486864.9],
  groundHeight: 44.47,
  groundSamplePoints: [[4.23,2.38],[4.917,1.119],[3.543,3.641],[5.153,2.882]],
  groundNapM: 1.48,
  parts: [
  {
    vertices: [
      [4.419,-0.804,-0.55],
      [-1.362,-4.192,-0.55],
      [-4.657,0.522,-0.55],
      [1.67,4.242,-0.55],
      [-1.362,-4.192,14.223],
      [4.419,-0.804,14.319],
      [1.67,4.242,14.34],
      [-4.657,0.522,14.235],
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
    line: [[4.419,-0.788],[1.671,4.257]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.93,0.614],[5.01,7.29,0.58],[8.19,10.46,0.58],[11.36,13.64,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 14.28,
    sill: true,
    ledge: 4.45,
  },
];

await canalBuilding(survey, facades, {
  slug: "spui-26-amsterdam",
  name: "Spui 26 (Amsterdam)",
  description: "Spui 26 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_01352/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005004?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
