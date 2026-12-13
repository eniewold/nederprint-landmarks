// Kerkstraat 306 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179214",
  origin: [121437.26,486184.98],
  groundHeight: 44.543,
  groundSamplePoints: [[1.11,4.808],[-0.168,5.105],[2.388,4.511],[1.347,5.831]],
  groundNapM: 1.553,
  parts: [
  {
    vertices: [
      [1.761,-4.068,-0.55],
      [-3.355,-2.896,-0.55],
      [-1.752,4.1,-0.55],
      [3.36,2.912,-0.55],
      [2.686,-0.027,-0.55],
      [-2.449,1.057,-0.55],
      [1.761,-4.068,8.016],
      [2.686,-0.027,11.634],
      [-2.449,1.057,11.688],
      [-3.355,-2.896,8.148],
      [-1.752,4.1,7.495],
      [3.36,2.912,7.585],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [4,7,6],
      [6,0,4],
      [9,5,1],
      [5,9,8],
      [10,2,5],
      [5,8,10],
      [2,10,3],
      [11,3,10],
      [3,11,4],
      [7,4,11],
      [6,1,0],
      [1,6,9],
      [10,8,7],
      [7,11,10],
      [7,8,6],
      [9,6,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.36,2.899],[-1.752,4.087]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.4,0.57],[5.48,7.56,0.57]],
    depth: 0.41,
    arch: 0.35,
    crown: 8.2,
    sill: true,
    ledge: 4.92,
  },
];

await canalBuilding(survey, facades, {
  slug: "kerkstraat-306-amsterdam",
  name: "Kerkstraat 306 (Amsterdam)",
  description: "Kerkstraat 306 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_01225/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003990?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
