// Bloemgracht 183 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174738",
  origin: [120317.76,487429.15],
  groundHeight: 42.988,
  groundSamplePoints: [[-1.456,4.09],[1.387,5.101],[-4.3,3.079],[-1.808,5.079]],
  groundNapM: -0.002,
  parts: [
  {
    vertices: [
      [-6.687,0.786,-0.55],
      [4.688,4.83,-0.55],
      [6.691,-0.809,-0.55],
      [-4.682,-4.854,-0.55],
      [-5.017,-3.911,-0.55],
      [-6.415,0.022,-0.55],
      [5.631,2.175,-0.55],
      [-5.017,-3.911,5.606],
      [-4.682,-4.854,4.458],
      [4.688,4.83,4.633],
      [-6.687,0.786,4.238],
      [6.691,-0.809,4.5],
      [5.631,2.175,8.134],
      [-6.415,0.022,5.246],
      [-4.694,-1.64,7.942],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [6,5,1],
      [2,4,6],
      [5,6,4],
      [8,4,3],
      [4,8,7],
      [0,10,1],
      [9,1,10],
      [6,12,11],
      [11,2,6],
      [1,9,6],
      [12,6,9],
      [13,5,4],
      [4,7,13],
      [8,3,2],
      [2,11,8],
      [10,0,5],
      [5,13,10],
      [8,11,12],
      [8,14,7],
      [14,8,12],
      [9,10,13],
      [14,12,9],
      [9,13,14],
      [14,13,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.683,4.84],[-6.691,0.796]],
    margin: 0.44,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,4.27,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 4.91,
    sill: true,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "bloemgracht-183-amsterdam",
  name: "Bloemgracht 183 (Amsterdam)",
  description: "Bloemgracht 183 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 5 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002958?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
