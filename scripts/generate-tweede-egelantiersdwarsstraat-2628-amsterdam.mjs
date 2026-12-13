// Tweede Egelantiersdwarsstraat 26–28 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172622",
  origin: [120613.15,487733.8],
  groundHeight: 43.598,
  groundSamplePoints: [[3.537,1.205],[3.825,0.319],[3.248,2.091],[4.535,1.53]],
  groundNapM: 0.608,
  parts: [
  {
    vertices: [
      [-1.656,-2.562,-0.55],
      [-2.897,0.95,-0.55],
      [1.677,2.567,-0.55],
      [1.737,2.498,-0.55],
      [2.83,-0.893,-0.55],
      [2.832,-0.978,-0.55],
      [1.462,-1.462,-0.55],
      [0.542,2.166,-0.55],
      [1.462,-1.462,12.585],
      [1.462,-1.462,10.339],
      [0.542,2.166,10.506],
      [0.542,2.166,12.565],
      [-2.897,0.95,12.583],
      [2.83,-0.893,10.531],
      [1.737,2.498,10.661],
      [-1.656,-2.562,12.601],
      [1.677,2.567,10.659],
      [2.832,-0.978,10.525],
    ],
    faces: [
      [6,4,5],
      [1,6,0],
      [6,1,7],
      [7,2,3],
      [7,4,6],
      [4,7,3],
      [10,11,8],
      [8,9,10],
      [1,12,10],
      [10,7,1],
      [11,10,12],
      [3,14,13],
      [13,4,3],
      [12,1,0],
      [0,15,12],
      [7,10,2],
      [16,2,10],
      [4,13,17],
      [17,5,4],
      [9,6,5],
      [5,17,9],
      [2,16,3],
      [14,3,16],
      [9,0,6],
      [9,8,15],
      [0,9,15],
      [17,13,9],
      [10,9,13],
      [14,16,10],
      [14,10,13],
      [11,12,8],
      [15,8,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.83,-0.985],[1.676,2.559]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.28,0.72],[4.47,6.65,0.65],[7.66,9.84,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 10.48,
    sill: false,
    ledge: 3.8,
  },
  {
    line: [[-2.899,0.943],[-1.658,-2.57]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.95,0.72],[4.14,6.06,0.65],[7.07,8.98,0.65],[9.99,11.91,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "tweede-egelantiersdwarsstraat-2628-amsterdam",
  name: "Tweede Egelantiersdwarsstraat 26–28 (Amsterdam)",
  description: "Tweede Egelantiersdwarsstraat 26–28 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002576?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
