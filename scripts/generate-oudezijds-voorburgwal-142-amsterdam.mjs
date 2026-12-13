// Oudezijds Voorburgwal 142 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178933",
  origin: [121599.86,487382.95],
  groundHeight: 44.012,
  groundSamplePoints: [[-2.691,-5.356],[-1.696,-5.856],[-3.687,-4.857],[-3.162,-6.295]],
  groundNapM: 1.022,
  parts: [
  {
    vertices: [
      [-0.095,-5.149,-0.55],
      [-4.076,-3.152,-0.55],
      [0.089,5.158,-0.55],
      [4.067,3.153,-0.55],
      [-4.076,-3.152,8.688],
      [-0.095,-5.149,8.711],
      [4.067,3.153,8.808],
      [0.089,5.158,8.785],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.077,-3.151],[-0.095,-5.148]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.67,0.72],[3.86,5.44,0.65],[6.45,8.02,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 8.66,
    sill: false,
    ledge: 3.19,
  },
];

await canalBuilding(survey, facades, {
  slug: "oudezijds-voorburgwal-142-amsterdam",
  name: "Oudezijds Voorburgwal 142 (Amsterdam)",
  description: "Oudezijds Voorburgwal 142 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004696?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
