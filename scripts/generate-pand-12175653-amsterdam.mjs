// Pand 12175653 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175653",
  origin: [121160.11,486289.9],
  groundHeight: 43.956,
  groundSamplePoints: [[-0.674,-2.917],[1.102,-3.333],[-2.451,-2.501],[-0.914,-3.939]],
  groundNapM: 0.966,
  parts: [
  {
    vertices: [
      [3.188,-2.422,-0.55],
      [-3.92,-0.758,-0.55],
      [-3.302,1.922,-0.55],
      [-1.939,1.604,-0.55],
      [-0.742,2.35,-0.55],
      [1.694,1.78,-0.55],
      [2.443,0.575,-0.55],
      [3.804,0.257,-0.55],
      [2.443,0.575,3.4],
      [1.694,1.78,3.392],
      [3.804,0.257,3.396],
      [-0.742,2.35,3.397],
      [-1.939,1.604,3.409],
      [-3.92,-0.758,3.439],
      [3.188,-2.422,3.423],
      [-3.302,1.922,3.412],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [6,7,0],
      [6,1,3],
      [3,5,6],
      [1,6,0],
      [5,9,6],
      [8,6,9],
      [6,8,10],
      [10,7,6],
      [4,11,9],
      [9,5,4],
      [3,12,11],
      [11,4,3],
      [14,1,0],
      [1,14,13],
      [2,15,12],
      [12,3,2],
      [15,2,1],
      [1,13,15],
      [7,10,0],
      [14,0,10],
      [15,13,12],
      [9,11,12],
      [14,10,8],
      [12,13,8],
      [8,9,12],
      [14,8,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.92,-0.77],[3.187,-2.435]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.74,0.561]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175653-amsterdam",
  name: "Pand 12175653 (Amsterdam)",
  description: "Pand 12175653 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
