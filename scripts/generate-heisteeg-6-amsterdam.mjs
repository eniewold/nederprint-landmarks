// Heisteeg 6 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176933",
  origin: [121027.44,486891.54],
  groundHeight: 44.539,
  groundSamplePoints: [[1.0,-4.346],[2.286,-4.04],[-0.287,-4.652],[1.243,-5.367]],
  groundNapM: 1.549,
  parts: [
  {
    vertices: [
      [-3.277,2.124,-0.55],
      [1.77,3.91,-0.55],
      [3.261,-2.404,-0.55],
      [-1.885,-3.63,-0.55],
      [1.77,3.91,10.332],
      [-3.277,2.124,10.27],
      [3.261,-2.404,9.946],
      [-1.885,-3.63,9.919],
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
    line: [[-1.886,-3.645],[3.26,-2.42]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.56,0.574],[4.64,6.51,0.574],[7.41,9.27,0.574]],
    depth: 0.41,
    arch: 0.35,
    crown: 9.91,
    sill: true,
    ledge: 4.08,
  },
];

await canalBuilding(survey, facades, {
  slug: "heisteeg-6-amsterdam",
  name: "Heisteeg 6 (Amsterdam)",
  description: "Heisteeg 6 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003364?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
