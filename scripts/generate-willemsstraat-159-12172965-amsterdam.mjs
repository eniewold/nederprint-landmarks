// Willemsstraat 159 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172965",
  origin: [120592.37,488195.99],
  groundHeight: 43.419,
  groundSamplePoints: [[-0.936,3.942],[-2.296,3.619],[0.424,4.264],[-1.178,4.963]],
  groundNapM: 0.429,
  parts: [
  {
    vertices: [
      [3.342,-1.972,-0.55],
      [-2.098,-3.26,-0.55],
      [-3.343,1.994,-0.55],
      [2.095,3.285,-0.55],
      [2.686,0.791,-0.55],
      [2.915,-0.174,-0.55],
      [1.533,-2.399,-0.55],
      [-2.752,-0.498,-0.55],
      [2.915,-0.174,10.195],
      [2.915,-0.174,6.847],
      [2.686,0.791,11.639],
      [0.456,-1.345,9.353],
      [0.456,-1.345,7.051],
      [-2.752,-0.498,11.623],
      [-2.098,-3.26,7.49],
      [3.342,-1.972,6.865],
      [1.533,-2.399,7.5],
      [1.533,-2.399,7.003],
      [-3.343,1.994,7.853],
      [2.095,3.285,7.869],
    ],
    faces: [
      [5,0,6],
      [6,1,7],
      [4,2,3],
      [4,5,6],
      [2,4,7],
      [7,4,6],
      [4,10,9],
      [9,5,4],
      [8,9,10],
      [11,12,9],
      [9,8,11],
      [14,7,1],
      [7,14,13],
      [5,9,0],
      [15,0,9],
      [12,11,16],
      [16,17,12],
      [17,1,6],
      [17,16,14],
      [1,17,14],
      [15,6,0],
      [6,15,17],
      [18,2,7],
      [7,13,18],
      [3,19,4],
      [10,4,19],
      [2,18,3],
      [19,3,18],
      [9,12,17],
      [17,15,9],
      [11,13,14],
      [14,16,11],
      [11,8,10],
      [13,11,10],
      [13,10,19],
      [19,18,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.095,3.273],[-3.344,1.983]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,4.6,0.601],[5.68,7.97,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 8.61,
    sill: true,
    ledge: 5.12,
  },
];

await canalBuilding(survey, facades, {
  slug: "willemsstraat-159-12172965-amsterdam",
  name: "Willemsstraat 159 (Amsterdam)",
  description: "Willemsstraat 159 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004915?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
