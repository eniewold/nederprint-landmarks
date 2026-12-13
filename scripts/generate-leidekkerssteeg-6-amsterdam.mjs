// Leidekkerssteeg 6 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179030",
  origin: [121559.15,487359.79],
  groundHeight: 44.061,
  groundSamplePoints: [[3.464,-1.674],[3.974,-0.59],[2.954,-2.759],[4.414,-2.121]],
  groundNapM: 1.071,
  parts: [
  {
    vertices: [
      [-3.296,-0.985,-0.55],
      [-1.227,3.213,-0.55],
      [3.26,1.058,-0.55],
      [1.218,-3.28,-0.55],
      [-0.908,-2.198,-0.55],
      [1.073,2.108,-0.55],
      [-3.296,-0.985,9.349],
      [-0.908,-2.198,12.268],
      [-1.227,3.213,9.525],
      [1.073,2.108,12.307],
      [1.218,-3.28,10.073],
      [3.26,1.058,10.074],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [6,0,4],
      [4,7,6],
      [6,1,0],
      [1,6,8],
      [1,8,5],
      [9,5,8],
      [10,4,3],
      [4,10,7],
      [2,11,10],
      [10,3,2],
      [5,9,11],
      [11,2,5],
      [6,7,9],
      [9,8,6],
      [7,10,11],
      [11,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.263,1.069],[-1.223,3.225]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.29,0.541],[4.48,6.67,0.541],[7.68,9.87,0.541]],
    depth: 0.41,
    arch: 0,
    crown: 10.51,
    sill: false,
    ledge: 3.81,
  },
  {
    line: [[1.222,-3.268],[3.263,1.069]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.29,0.52],[4.48,6.68,0.52],[7.69,9.88,0.52]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "leidekkerssteeg-6-amsterdam",
  name: "Leidekkerssteeg 6 (Amsterdam)",
  description: "Leidekkerssteeg 6 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004152?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
