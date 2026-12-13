// Tuinstraat 236 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168224",
  origin: [120424.68,487747.91],
  groundHeight: 43.664,
  groundSamplePoints: [[-2.042,5.912],[-3.316,5.489],[-0.768,6.336],[-2.373,6.909]],
  groundNapM: 0.674,
  parts: [
  {
    vertices: [
      [4.157,-3.764,-0.55],
      [-0.924,-5.501,-0.55],
      [-4.161,3.774,-0.55],
      [0.935,5.468,-0.55],
      [1.295,4.438,-0.55],
      [-1.132,4.78,-0.55],
      [1.295,4.438,9.337],
      [1.295,4.438,3.996],
      [-1.132,4.78,4.144],
      [-1.132,4.78,9.395],
      [-0.924,-5.501,9.611],
      [4.157,-3.764,9.437],
      [0.935,5.468,3.996],
      [-4.161,3.774,9.498],
    ],
    faces: [
      [1,4,0],
      [5,1,2],
      [4,5,3],
      [4,1,5],
      [8,9,6],
      [6,7,8],
      [11,1,0],
      [1,11,10],
      [7,6,11],
      [0,4,7],
      [7,11,0],
      [5,8,12],
      [12,3,5],
      [3,12,7],
      [7,4,3],
      [13,2,1],
      [1,10,13],
      [2,13,8],
      [8,5,2],
      [9,8,13],
      [12,8,7],
      [11,6,10],
      [13,10,9],
      [9,10,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.928,-5.49],[4.153,-3.753]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.93,0.581],[4.12,5.95,0.581],[6.96,8.79,0.581]],
    depth: 0.41,
    arch: 0,
    crown: 9.43,
    sill: false,
    ledge: 3.45,
  },
  {
    line: [[0.932,5.478],[-4.165,3.784]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.39,0.581]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "tuinstraat-236-amsterdam",
  name: "Tuinstraat 236 (Amsterdam)",
  description: "Tuinstraat 236 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00997/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005159?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
