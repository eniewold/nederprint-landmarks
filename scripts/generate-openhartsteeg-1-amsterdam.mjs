// Openhartsteeg 1 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175628",
  origin: [121227.05,486638.41],
  groundHeight: 43.397,
  groundSamplePoints: [[-4.182,0.905],[-4.656,-1.238],[-3.709,3.048],[-5.208,1.132]],
  groundNapM: 0.407,
  parts: [
  {
    vertices: [
      [-1.915,4.906,-0.55],
      [3.816,3.736,-0.55],
      [1.901,-4.93,-0.55],
      [-3.81,-3.667,-0.55],
      [1.211,4.267,-0.55],
      [-0.765,-4.34,-0.55],
      [-0.765,-4.34,17.519],
      [1.901,-4.93,13.452],
      [-1.915,4.906,13.053],
      [-3.81,-3.667,13.119],
      [3.816,3.736,13.597],
      [1.211,4.267,17.554],
    ],
    faces: [
      [4,1,2],
      [5,3,0],
      [5,4,2],
      [4,5,0],
      [7,5,2],
      [5,7,6],
      [8,0,3],
      [3,9,8],
      [9,3,5],
      [5,6,9],
      [1,10,7],
      [7,2,1],
      [4,11,10],
      [10,1,4],
      [0,8,4],
      [11,4,8],
      [6,7,10],
      [10,11,6],
      [11,8,9],
      [9,6,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.917,4.9],[-3.811,-3.672]],
    margin: 0.44,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,3.77,0.524],[4.85,7.01,0.524],[7.91,10.07,0.524],[10.97,13.13,0.524]],
    depth: 0.41,
    arch: 0.35,
    crown: 13.77,
    sill: true,
    ledge: 4.29,
  },
];

await canalBuilding(survey, facades, {
  slug: "openhartsteeg-1-amsterdam",
  name: "Openhartsteeg 1 (Amsterdam)",
  description: "Openhartsteeg 1 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 4 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004741?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
