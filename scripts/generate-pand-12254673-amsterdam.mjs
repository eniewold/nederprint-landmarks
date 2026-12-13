// Pand 12254673 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012254673",
  origin: [121211.77,486585.63],
  groundHeight: 44.171,
  groundSamplePoints: [[-0.961,-4.205],[-1.523,-4.079],[-0.398,-4.332],[-1.191,-5.23]],
  groundNapM: 1.181,
  parts: [
  {
    vertices: [
      [-4.045,-0.841,-0.55],
      [-3.123,3.125,-0.55],
      [4.176,1.483,-0.55],
      [3.283,-2.487,-0.55],
      [1.479,-2.082,-0.55],
      [1.365,-2.568,-0.55],
      [0.463,-3.134,-0.55],
      [-1.788,-2.628,-0.55],
      [-2.352,-1.733,-0.55],
      [-2.239,-1.248,-0.55],
      [-3.123,3.125,2.907],
      [-4.045,-0.841,3.042],
      [-2.239,-1.248,3.037],
      [-2.352,-1.733,3.053],
      [-1.788,-2.628,3.076],
      [4.176,1.483,2.884],
      [0.463,-3.134,3.069],
      [1.365,-2.568,3.041],
      [1.479,-2.082,3.025],
      [3.283,-2.487,3.019],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [4,5,6],
      [9,7,8],
      [1,9,0],
      [9,4,6],
      [7,9,6],
      [1,4,9],
      [10,1,0],
      [0,11,10],
      [12,0,9],
      [0,12,11],
      [12,9,8],
      [8,13,12],
      [13,8,7],
      [7,14,13],
      [1,10,15],
      [15,2,1],
      [16,7,6],
      [7,16,14],
      [17,6,5],
      [6,17,16],
      [19,4,3],
      [4,19,18],
      [4,18,5],
      [17,5,18],
      [2,15,3],
      [19,3,15],
      [16,17,18],
      [13,14,12],
      [10,11,12],
      [19,15,18],
      [14,16,12],
      [10,18,15],
      [18,12,16],
      [18,10,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.79,-2.635],[0.461,-3.141]],
    margin: 0.38,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.38,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12254673-amsterdam",
  name: "Pand 12254673 (Amsterdam)",
  description: "Pand 12254673 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
