// Lindenstraat 59 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173709",
  origin: [120744.84,488065.06],
  groundHeight: 43.681,
  groundSamplePoints: [[-2.088,5.86],[-3.483,5.453],[-0.693,6.268],[-2.383,6.868]],
  groundNapM: 0.691,
  parts: [
  {
    vertices: [
      [3.11,-1.537,-0.55],
      [4.446,-5.585,-0.55],
      [2.521,-6.198,-0.55],
      [1.804,-6.367,-0.55],
      [0.437,-2.222,-0.55],
      [-2.496,-3.081,-0.55],
      [-4.5,3.763,-0.55],
      [1.081,5.392,-0.55],
      [1.081,5.392,12.393],
      [-4.5,3.763,12.442],
      [-2.496,-3.081,12.502],
      [0.437,-2.222,12.476],
      [1.804,-6.367,12.511],
      [2.521,-6.198,12.505],
      [4.446,-5.585,12.488],
      [3.11,-1.537,12.453],
    ],
    faces: [
      [0,1,2],
      [2,3,4],
      [4,5,6],
      [4,7,0],
      [0,2,4],
      [7,4,6],
      [6,9,8],
      [8,7,6],
      [9,6,5],
      [5,10,9],
      [11,5,4],
      [5,11,10],
      [11,4,3],
      [3,12,11],
      [13,3,2],
      [3,13,12],
      [0,15,1],
      [14,1,15],
      [14,2,1],
      [2,14,13],
      [7,8,0],
      [15,0,8],
      [13,14,15],
      [11,12,13],
      [9,10,11],
      [15,8,11],
      [11,13,15],
      [9,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.08,5.379],[-4.5,3.75]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.33,0.619],[4.41,6.25,0.58],[7.15,8.99,0.58],[9.89,11.73,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 12.37,
    sill: true,
    ledge: 3.85,
  },
  {
    line: [[-2.496,-3.094],[0.436,-2.235]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.35,0.72],[4.43,6.29,0.58],[7.19,9.04,0.58],[9.94,11.8,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[0.436,-2.235],[1.803,-6.379]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.35,0.72],[4.43,6.29,0.58],[7.19,9.05,0.58],[9.95,11.8,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "lindenstraat-59-amsterdam",
  name: "Lindenstraat 59 (Amsterdam)",
  description: "Lindenstraat 59 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00084/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004185?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
