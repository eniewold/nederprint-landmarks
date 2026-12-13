// Waalsteeg 8–10 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012183103",
  origin: [121979.18,487466.43],
  groundHeight: 44.05,
  groundSamplePoints: [[1.517,3.216],[4.339,1.894],[-1.306,4.539],[1.962,4.167]],
  groundNapM: 1.06,
  parts: [
  {
    vertices: [
      [-6.569,0.601,-0.55],
      [-4.701,4.643,-0.55],
      [6.588,-0.648,-0.55],
      [4.75,-4.627,-0.55],
      [-4.701,4.643,3.984],
      [-6.569,0.601,4.995],
      [6.588,-0.648,4.08],
      [4.75,-4.627,5.076],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,1,0],
      [0,5,4],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [2,6,3],
      [7,3,6],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.589,-0.651],[-4.701,4.639]],
    margin: 0.44,
    bays: 6,
    entrance: 0,
    storeys: [[0.53,3.44,0.513]],
    depth: 0.41,
    arch: 0.35,
    crown: 4.08,
    sill: true,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "waalsteeg-810-amsterdam",
  name: "Waalsteeg 8–10 (Amsterdam)",
  description: "Waalsteeg 8–10 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 6 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005342?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
