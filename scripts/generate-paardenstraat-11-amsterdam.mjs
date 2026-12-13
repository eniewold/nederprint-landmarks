// Paardenstraat 11 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177690",
  origin: [121707.73,486634.73],
  groundHeight: 43.771,
  groundSamplePoints: [[-9.636,0.997],[-9.427,2.391],[-9.845,-0.396],[-10.674,1.153]],
  groundNapM: 0.781,
  parts: [
  {
    vertices: [
      [-7.882,3.573,-0.55],
      [8.624,1.991,-0.55],
      [7.994,-3.591,-0.55],
      [-8.717,-2.002,-0.55],
      [8.624,1.991,17.435],
      [-7.882,3.573,17.426],
      [7.994,-3.591,17.52],
      [-8.717,-2.002,17.511],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.883,3.584],[-8.719,-1.99]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.75,0.605],[3.94,5.7,0.605],[6.71,8.46,0.605],[9.47,11.23,0.605],[12.24,14.0,0.605],[15.01,16.76,0.605]],
    depth: 0.41,
    arch: 0,
    crown: 17.4,
    sill: false,
    ledge: 3.27,
  },
];

await canalBuilding(survey, facades, {
  slug: "paardenstraat-11-amsterdam",
  name: "Paardenstraat 11 (Amsterdam)",
  description: "Paardenstraat 11 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004789?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
