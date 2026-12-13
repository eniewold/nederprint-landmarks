// Stoofsteeg 1 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178923",
  origin: [121636.83,487303.35],
  groundHeight: 44.023,
  groundSamplePoints: [[-2.012,-3.722],[-2.732,-3.318],[-1.291,-4.126],[-2.525,-4.637]],
  groundNapM: 1.033,
  parts: [
  {
    vertices: [
      [-2.792,-1.736,-0.55],
      [-0.104,3.32,-0.55],
      [2.812,1.764,-0.55],
      [0.09,-3.352,-0.55],
      [1.076,-1.498,-0.55],
      [-1.74,0.243,-0.55],
      [-1.74,0.243,12.016],
      [-2.792,-1.736,7.874],
      [-0.104,3.32,7.68],
      [2.812,1.764,7.328],
      [0.09,-3.352,8.046],
      [1.076,-1.498,11.926],
    ],
    faces: [
      [4,3,0],
      [2,5,1],
      [5,2,4],
      [5,4,0],
      [7,5,0],
      [5,7,6],
      [8,1,5],
      [5,6,8],
      [1,8,9],
      [9,2,1],
      [7,0,3],
      [3,10,7],
      [4,11,10],
      [10,3,4],
      [2,9,4],
      [11,4,9],
      [10,11,6],
      [6,7,10],
      [8,6,11],
      [11,9,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.793,-1.736],[0.09,-3.352]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.72,0.72],[5.8,8.22,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 8.86,
    sill: true,
    ledge: 5.24,
  },
];

await canalBuilding(survey, facades, {
  slug: "stoofsteeg-1-amsterdam",
  name: "Stoofsteeg 1 (Amsterdam)",
  description: "Stoofsteeg 1 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005053?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
