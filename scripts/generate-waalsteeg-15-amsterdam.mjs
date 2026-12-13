// Waalsteeg 15 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012183101",
  origin: [121985.06,487474.88],
  groundHeight: 44.045,
  groundSamplePoints: [[-2.497,-5.466],[-1.707,-5.839],[-3.287,-5.094],[-2.945,-6.416]],
  groundNapM: 1.055,
  parts: [
  {
    vertices: [
      [-0.341,-4.987,-0.55],
      [-3.501,-3.497,-0.55],
      [0.335,4.979,-0.55],
      [3.517,3.538,-0.55],
      [1.158,4.606,-0.55],
      [-1.788,-4.305,-0.55],
      [3.517,3.538,5.231],
      [1.158,4.606,8.917],
      [-3.501,-3.497,6.606],
      [-1.788,-4.305,8.785],
      [-0.341,-4.987,6.512],
      [0.335,4.979,7.875],
    ],
    faces: [
      [5,3,0],
      [4,5,1],
      [1,2,4],
      [3,5,4],
      [4,7,6],
      [6,3,4],
      [8,1,5],
      [5,9,8],
      [3,6,0],
      [10,0,6],
      [8,2,1],
      [2,8,11],
      [10,5,0],
      [5,10,9],
      [2,11,4],
      [7,4,11],
      [6,7,9],
      [9,10,6],
      [7,11,8],
      [8,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.501,-3.5],[-0.341,-4.99]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.88,0.72],[4.96,6.61,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 7.25,
    sill: true,
    ledge: 4.4,
  },
];

await canalBuilding(survey, facades, {
  slug: "waalsteeg-15-amsterdam",
  name: "Waalsteeg 15 (Amsterdam)",
  description: "Waalsteeg 15 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005342?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
