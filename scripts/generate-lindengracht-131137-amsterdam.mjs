// Lindengracht 131–137 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173714",
  origin: [120709.67,488102.99],
  groundHeight: 43.691,
  groundSamplePoints: [[4.971,0.931],[5.459,-1.133],[4.483,2.996],[5.993,1.173]],
  groundNapM: 0.701,
  parts: [
  {
    vertices: [
      [-3.615,-2.802,-0.55],
      [-4.902,2.635,-0.55],
      [-4.91,2.965,-0.55],
      [2.682,4.762,-0.55],
      [4.635,-3.497,-0.55],
      [-1.096,-4.852,-0.55],
      [-1.551,-2.928,-0.55],
      [-2.273,-2.482,-0.55],
      [4.635,-3.497,5.866],
      [2.682,4.762,5.815],
      [-2.273,-2.482,5.852],
      [-1.551,-2.928,5.856],
      [-1.096,-4.852,5.868],
      [-4.91,2.965,5.817],
      [-4.902,2.635,5.819],
      [-3.615,-2.802,5.853],
    ],
    faces: [
      [3,1,2],
      [6,3,4],
      [4,5,6],
      [1,7,0],
      [7,3,6],
      [1,3,7],
      [3,9,4],
      [8,4,9],
      [10,7,6],
      [6,11,10],
      [8,5,4],
      [5,8,12],
      [11,6,5],
      [5,12,11],
      [2,13,9],
      [9,3,2],
      [13,2,1],
      [1,14,13],
      [10,0,7],
      [0,10,15],
      [14,1,0],
      [0,15,14],
      [9,13,14],
      [12,8,11],
      [14,15,10],
      [9,11,8],
      [14,10,9],
      [11,9,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.634,-3.508],[2.681,4.749]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.62,0.629],[3.81,5.14,0.629]],
    depth: 0.41,
    arch: 0,
    crown: 5.78,
    sill: false,
    ledge: 3.14,
  },
  {
    line: [[-4.977,2.938],[-3.616,-2.813]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.62,0.626],[3.81,5.14,0.626]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "lindengracht-131137-amsterdam",
  name: "Lindengracht 131–137 (Amsterdam)",
  description: "Lindengracht 131–137 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004184?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
