// Pand bij Noordelijke Singel (224678) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012224678",
  origin: [121830.39,491333.79],
  groundHeight: 44.201,
  groundSamplePoints: [[2.933,-0.843],[3.193,0.064],[2.674,-1.749],[3.943,-1.132]],
  groundNapM: 1.211,
  courts: 0,
  parts: [
  {
    vertices: [
      [2.155,1.357,-0.55],
      [1.116,-2.269,-0.55],
      [-2.151,-1.333,-0.55],
      [-1.113,2.294,-0.55],
      [1.564,-0.708,-0.55],
      [-1.71,0.209,-0.55],
      [2.155,1.357,2.374],
      [-1.113,2.294,2.354],
      [-1.71,0.209,2.641],
      [-2.151,-1.333,2.135],
      [1.116,-2.269,2.146],
      [1.564,-0.708,2.657],
    ],
    faces: [
      [5,4,1],
      [1,2,5],
      [4,3,0],
      [3,4,5],
      [3,7,0],
      [6,0,7],
      [7,3,5],
      [5,8,7],
      [9,2,1],
      [1,10,9],
      [4,11,10],
      [10,1,4],
      [9,5,2],
      [5,9,8],
      [0,6,4],
      [11,4,6],
      [10,11,8],
      [8,9,10],
      [7,8,11],
      [11,6,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.116,-2.284],[2.155,1.342]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.73,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-noordelijke-singel-224678-amsterdam",
  name: "Pand bij Noordelijke Singel (224678)",
  description: "De gevel aan de waterzijde is circa 3,77 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
