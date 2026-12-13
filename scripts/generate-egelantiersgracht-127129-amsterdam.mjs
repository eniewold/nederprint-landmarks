// Egelantiersgracht 127–129 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169971",
  origin: [120479.58,487623.42],
  groundHeight: 43.738,
  groundSamplePoints: [[-4.801,-1.697],[-5.292,-0.359],[-4.31,-3.035],[-5.787,-2.059]],
  groundNapM: 0.748,
  parts: [
  {
    vertices: [
      [4.474,-1.478,-0.55],
      [-2.548,-3.917,-0.55],
      [-4.513,1.434,-0.55],
      [2.619,3.914,-0.55],
      [3.482,1.404,-0.55],
      [-2.743,-3.388,-0.55],
      [-3.66,1.731,-0.55],
      [-2.743,-3.388,6.556],
      [-2.743,-3.388,5.858],
      [-2.548,-3.917,5.67],
      [-4.513,1.434,5.648],
      [4.474,-1.478,6.192],
      [2.619,3.914,6.765],
      [-3.66,1.731,7.24],
      [-2.366,-3.28,6.549],
      [3.482,1.404,10.985],
      [-0.863,0.109,10.985],
    ],
    faces: [
      [5,0,1],
      [6,5,2],
      [4,6,3],
      [0,5,4],
      [6,4,5],
      [9,5,1],
      [8,9,7],
      [5,9,8],
      [10,2,5],
      [5,8,10],
      [9,1,0],
      [0,11,9],
      [6,13,12],
      [12,3,6],
      [2,10,6],
      [13,6,10],
      [7,14,8],
      [3,12,4],
      [15,4,12],
      [4,15,11],
      [11,0,4],
      [14,16,13],
      [14,10,8],
      [10,14,13],
      [13,16,12],
      [15,12,16],
      [11,15,16],
      [14,7,9],
      [14,11,16],
      [11,14,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.516,1.444],[-2.552,-3.908]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.45,0.61],[4.53,5.92,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 6.56,
    sill: true,
    ledge: 3.97,
  },
  {
    line: [[-2.552,-3.908],[4.47,-1.469]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.45,0.57],[4.53,5.92,0.57]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "egelantiersgracht-127129-amsterdam",
  name: "Egelantiersgracht 127–129 (Amsterdam)",
  description: "Egelantiersgracht 127–129 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002803?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
