// Matrozenhof 4–24 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170233",
  origin: [122886.94,486945.28],
  groundHeight: 45.901,
  groundSamplePoints: [[-5.89,3.51],[-4.094,6.539],[-7.686,0.481],[-6.793,4.045]],
  groundNapM: 2.911,
  parts: [
  {
    vertices: [
      [3.862,-6.266,-0.55],
      [2.056,-5.196,-0.55],
      [0.224,-8.291,-0.55],
      [-8.319,-3.226,-0.55],
      [-1.136,8.89,-0.55],
      [7.403,3.826,-0.55],
      [5.422,0.484,-0.55],
      [7.228,-0.585,-0.55],
      [5.545,-3.426,-0.55],
      [5.422,0.484,15.514],
      [7.403,3.826,15.518],
      [7.228,-0.585,15.526],
      [2.056,-5.196,15.509],
      [3.862,-6.266,15.52],
      [5.545,-3.426,15.523],
      [-1.136,8.89,15.463],
      [-8.319,-3.226,15.451],
      [0.224,-8.291,15.506],
    ],
    faces: [
      [1,2,3],
      [6,4,5],
      [6,7,8],
      [8,0,1],
      [4,6,3],
      [6,8,1],
      [1,3,6],
      [5,10,9],
      [9,6,5],
      [6,9,7],
      [11,7,9],
      [12,1,0],
      [0,13,12],
      [8,14,13],
      [13,0,8],
      [16,4,3],
      [4,16,15],
      [4,15,5],
      [10,5,15],
      [16,3,2],
      [2,17,16],
      [1,12,17],
      [17,2,1],
      [7,11,14],
      [14,8,7],
      [12,13,14],
      [16,17,12],
      [10,15,9],
      [14,11,9],
      [16,12,9],
      [16,9,15],
      [14,9,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.137,8.879],[-8.32,-3.236]],
    margin: 0.44,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,2.92,0.644],[4.11,6.02,0.644],[7.03,8.94,0.644],[9.95,11.86,0.644],[12.87,14.78,0.644]],
    depth: 0.41,
    arch: 0,
    crown: 15.42,
    sill: false,
    ledge: 3.44,
  },
  {
    line: [[3.86,-6.277],[7.226,-0.596]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.93,0.672],[4.12,6.04,0.65],[7.05,8.98,0.65],[9.99,11.91,0.65],[12.92,14.84,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "matrozenhof-424-amsterdam",
  name: "Matrozenhof 4–24 (Amsterdam)",
  description: "Matrozenhof 4–24 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 5 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005661?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
