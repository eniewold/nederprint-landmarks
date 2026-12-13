// Elandsstraat 115 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168960",
  origin: [120485.26,487054.3],
  groundHeight: 43.71,
  groundSamplePoints: [[-3.13,7.318],[-2.235,7.711],[-4.025,6.924],[-3.552,8.279]],
  groundNapM: 0.72,
  parts: [
  {
    vertices: [
      [1.791,-8.088,-0.55],
      [-4.133,5.389,-0.55],
      [-0.589,6.948,-0.55],
      [4.157,-3.353,-0.55],
      [2.47,-4.095,-0.55],
      [3.83,-7.182,-0.55],
      [3.459,-3.66,-0.55],
      [0.199,-4.473,-0.55],
      [-4.103,5.299,-0.55],
      [1.791,-8.088,11.793],
      [3.83,-7.182,11.874],
      [2.47,-4.095,11.777],
      [0.199,-4.473,11.68],
      [3.459,-3.66,11.867],
      [3.459,-3.66,11.817],
      [4.157,-3.353,11.103],
      [-0.589,6.948,11.189],
      [-4.103,5.299,15.075],
      [0.199,-4.473,15.177],
      [-4.133,5.389,15.066],
    ],
    faces: [
      [4,5,0],
      [2,7,8],
      [8,1,2],
      [2,3,6],
      [7,4,0],
      [4,2,6],
      [7,2,4],
      [9,0,5],
      [5,10,9],
      [4,11,5],
      [10,5,11],
      [12,7,0],
      [0,9,12],
      [15,6,3],
      [14,15,13],
      [6,15,14],
      [2,16,15],
      [15,3,2],
      [12,8,7],
      [12,18,17],
      [8,12,17],
      [19,1,8],
      [8,17,19],
      [1,19,16],
      [16,2,1],
      [13,12,14],
      [12,13,18],
      [11,4,6],
      [6,14,11],
      [19,17,16],
      [15,16,13],
      [17,18,16],
      [13,16,18],
      [9,10,11],
      [11,14,12],
      [12,9,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.797,6.868],[-4.377,5.295]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.29,0.72],[4.37,6.19,0.58],[7.09,8.9,0.58],[9.8,11.61,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 12.25,
    sill: true,
    ledge: 3.81,
    top: {"center":1.96,"width":2.83,"peak":14.82,"eave":12.1,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "elandsstraat-115-amsterdam",
  name: "Elandsstraat 115 (Amsterdam)",
  description: "Elandsstraat 115 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002819?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
