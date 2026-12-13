// Pand 12177324 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177324",
  origin: [120984.73,487957.05],
  groundHeight: 43.966,
  groundSamplePoints: [[2.794,-1.56],[2.073,-2.852],[3.516,-0.268],[3.711,-2.072]],
  groundNapM: 0.976,
  parts: [
  {
    vertices: [
      [0.172,-3.474,-0.55],
      [-3.06,-1.655,-0.55],
      [-0.156,3.503,-0.55],
      [3.057,1.693,-0.55],
      [3.057,1.693,3.61],
      [0.427,-3.018,-0.55],
      [-2.779,-1.158,-0.55],
      [0.427,-3.018,5.163],
      [0.427,-3.018,3.602],
      [-2.779,-1.158,3.587],
      [-2.779,-1.158,5.195],
      [-3.06,-1.655,5.161],
      [-0.156,3.503,3.595],
      [0.172,-3.474,5.132],
    ],
    faces: [
      [1,5,0],
      [5,1,6],
      [6,2,3],
      [5,6,3],
      [9,10,7],
      [7,8,9],
      [9,6,1],
      [9,11,10],
      [11,9,1],
      [9,2,6],
      [2,9,12],
      [2,12,3],
      [4,3,12],
      [3,4,8],
      [8,5,3],
      [13,1,0],
      [1,13,11],
      [8,7,13],
      [0,5,8],
      [8,13,0],
      [12,9,4],
      [8,4,9],
      [10,11,7],
      [13,7,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.173,-3.486],[3.058,1.682]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.93,0.627]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[3.058,1.682],[-0.156,3.491]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.92,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12177324-amsterdam",
  name: "Pand 12177324 (Amsterdam)",
  description: "Pand 12177324 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
