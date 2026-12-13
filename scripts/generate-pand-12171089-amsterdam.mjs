// Pand 12171089 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171089",
  origin: [121654.23,486389.92],
  groundHeight: 43.946,
  groundSamplePoints: [[-5.218,-1.218],[-4.958,-2.257],[-5.478,-0.179],[-6.237,-1.473]],
  groundNapM: 0.956,
  parts: [
  {
    vertices: [
      [-3.386,-2.967,-0.55],
      [-4.428,1.189,-0.55],
      [3.268,3.47,-0.55],
      [4.342,-0.768,-0.55],
      [1.912,-1.46,-0.55],
      [1.506,-2.88,-0.55],
      [-0.224,-3.391,-0.55],
      [-1.322,-2.38,-0.55],
      [-4.428,1.189,3.108],
      [-3.386,-2.967,3.031],
      [-1.322,-2.38,3.028],
      [-0.224,-3.391,3.004],
      [1.506,-2.88,3.001],
      [3.268,3.47,3.097],
      [1.912,-1.46,3.023],
      [4.342,-0.768,3.019],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [7,5,6],
      [1,7,0],
      [5,7,4],
      [1,4,7],
      [9,1,0],
      [1,9,8],
      [10,0,7],
      [0,10,9],
      [11,7,6],
      [7,11,10],
      [12,6,5],
      [6,12,11],
      [1,8,13],
      [13,2,1],
      [4,14,12],
      [12,5,4],
      [15,4,3],
      [4,15,14],
      [2,13,15],
      [15,3,2],
      [11,12,10],
      [8,9,10],
      [15,13,14],
      [14,10,12],
      [13,8,14],
      [10,14,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.429,1.188],[-3.388,-2.968]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.37,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12171089-amsterdam",
  name: "Pand 12171089 (Amsterdam)",
  description: "Pand 12171089 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
