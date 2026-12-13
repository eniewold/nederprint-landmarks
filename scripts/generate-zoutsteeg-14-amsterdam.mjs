// Zoutsteeg 14 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179187",
  origin: [121386.21,487486.68],
  groundHeight: 44.806,
  groundSamplePoints: [[-1.195,-3.961],[-0.236,-4.116],[-2.153,-3.805],[-1.363,-4.997]],
  groundNapM: 1.816,
  parts: [
  {
    vertices: [
      [-0.971,2.867,-0.55],
      [2.914,2.376,-0.55],
      [0.94,-2.953,-0.55],
      [-0.65,-2.682,-0.55],
      [-0.659,-2.742,-0.55],
      [-2.896,-2.332,-0.55],
      [-2.094,-0.168,-0.55],
      [1.875,2.508,-0.55],
      [1.777,-0.692,-0.55],
      [-0.65,-2.682,7.316],
      [0.94,-2.953,7.185],
      [-2.896,-2.332,7.461],
      [-0.659,-2.742,7.234],
      [-0.971,2.867,6.48],
      [-2.094,-0.168,10.542],
      [2.914,2.376,11.239],
      [1.875,2.508,6.347],
      [1.875,2.508,11.226],
      [1.777,-0.692,10.405],
      [0.659,-0.541,11.115],
      [0.659,-0.541,10.445],
      [1.777,-0.692,11.129],
    ],
    faces: [
      [8,0,7],
      [7,1,8],
      [8,2,3],
      [3,4,5],
      [0,8,6],
      [6,8,3],
      [6,3,5],
      [10,3,2],
      [3,10,9],
      [12,5,4],
      [5,12,11],
      [3,9,12],
      [12,4,3],
      [13,0,6],
      [6,14,13],
      [11,6,5],
      [6,11,14],
      [16,17,15],
      [1,7,16],
      [16,15,1],
      [8,18,10],
      [10,2,8],
      [21,20,18],
      [20,21,19],
      [17,16,20],
      [20,19,17],
      [1,15,18],
      [18,8,1],
      [21,18,15],
      [0,13,16],
      [16,7,0],
      [9,20,14],
      [9,11,12],
      [20,10,18],
      [11,9,14],
      [10,20,9],
      [17,19,21],
      [21,15,17],
      [14,20,13],
      [16,13,20],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.896,-2.317],[0.939,-2.939]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.27,0.72],[5.35,7.31,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 7.95,
    sill: true,
    ledge: 4.79,
  },
];

await canalBuilding(survey, facades, {
  slug: "zoutsteeg-14-amsterdam",
  name: "Zoutsteeg 14 (Amsterdam)",
  description: "Zoutsteeg 14 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005575?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
