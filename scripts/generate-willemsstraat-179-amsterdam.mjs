// Willemsstraat 179 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172961",
  origin: [120566.96,488189.99],
  groundHeight: 43.653,
  groundSamplePoints: [[3.992,0.049],[4.193,-0.88],[3.791,0.978],[5.019,0.271]],
  groundNapM: 0.663,
  parts: [
  {
    vertices: [
      [-1.602,-3.149,-0.55],
      [-2.868,2.465,-0.55],
      [0.759,3.282,-0.55],
      [1.189,1.378,-0.55],
      [2.27,1.623,-0.55],
      [3.075,-2.094,-0.55],
      [1.189,1.378,3.014],
      [0.759,3.282,2.975],
      [2.27,1.623,3.017],
      [-2.868,2.465,2.966],
      [-1.602,-3.149,3.082],
      [3.075,-2.094,3.094],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [2,7,3],
      [6,3,7],
      [3,6,4],
      [8,4,6],
      [9,1,0],
      [0,10,9],
      [1,9,2],
      [7,2,9],
      [10,0,5],
      [5,11,10],
      [4,8,5],
      [11,5,8],
      [9,10,6],
      [6,7,9],
      [11,8,6],
      [11,6,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.601,-3.151],[3.075,-2.095]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.4,0.52]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "willemsstraat-179-amsterdam",
  name: "Willemsstraat 179 (Amsterdam)",
  description: "Willemsstraat 179 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004915?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
