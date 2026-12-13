// Valckenierstraat 23 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170351",
  origin: [122470.48,486154.86],
  groundHeight: 43.404,
  groundSamplePoints: [[-3.722,-0.511],[-4.474,1.799],[-4.72,-0.836],[-2.149,-2.584]],
  groundNapM: 0.414,
  parts: [
  {
    vertices: [
      [-0.937,-4.71,-0.55],
      [-3.946,4.53,-0.55],
      [0.638,6.021,-0.55],
      [3.994,-4.29,-0.55],
      [-1.541,-6.089,-0.55],
      [-1.888,-5.019,-0.55],
      [3.994,-4.29,14.161],
      [0.638,6.021,14.191],
      [-3.946,4.53,10.997],
      [-0.937,-4.71,10.971],
      [-1.888,-5.019,10.309],
      [-1.541,-6.089,10.305],
    ],
    faces: [
      [0,1,2],
      [0,4,5],
      [0,2,3],
      [4,0,3],
      [2,7,6],
      [6,3,2],
      [9,1,0],
      [1,9,8],
      [1,8,2],
      [7,2,8],
      [5,10,0],
      [9,0,10],
      [11,5,4],
      [5,11,10],
      [11,4,3],
      [3,6,11],
      [9,10,11],
      [7,8,9],
      [9,11,6],
      [6,7,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.942,4.527],[-0.934,-4.713]],
    margin: 0.44,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,4.12,0.575],[5.2,7.47,0.575],[8.37,10.65,0.575]],
    depth: 0.41,
    arch: 0.35,
    crown: 11.29,
    sill: true,
    ledge: 4.64,
  },
];

await canalBuilding(survey, facades, {
  slug: "valckenierstraat-23-amsterdam",
  name: "Valckenierstraat 23 (Amsterdam)",
  description: "Valckenierstraat 23 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 4 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005250?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
