// Paardenstraat 13 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177693",
  origin: [121707.0,486629.01],
  groundHeight: 43.815,
  groundSamplePoints: [[-9.801,1.082],[-9.561,2.518],[-10.041,-0.353],[-10.837,1.256]],
  groundNapM: 0.825,
  parts: [
  {
    vertices: [
      [-7.987,3.718,-0.55],
      [8.724,2.129,-0.55],
      [8.053,-3.832,-0.55],
      [-8.949,-2.022,-0.55],
      [8.724,2.129,17.506],
      [-7.987,3.718,17.493],
      [8.053,-3.832,17.415],
      [-8.949,-2.022,17.405],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.989,3.73],[-8.95,-2.011]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.75,0.62],[3.94,5.69,0.62],[6.7,8.45,0.62],[9.46,11.22,0.62],[12.23,13.98,0.62],[14.99,16.74,0.62]],
    depth: 0.41,
    arch: 0,
    crown: 17.38,
    sill: false,
    ledge: 3.27,
  },
];

await canalBuilding(survey, facades, {
  slug: "paardenstraat-13-amsterdam",
  name: "Paardenstraat 13 (Amsterdam)",
  description: "Paardenstraat 13 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004789?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
