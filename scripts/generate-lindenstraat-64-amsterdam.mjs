// Lindenstraat 64 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173712",
  origin: [120727.85,488080.33],
  groundHeight: 43.752,
  groundSamplePoints: [[-2.126,7.195],[-3.277,6.855],[-0.975,7.534],[-2.423,8.202]],
  groundNapM: 0.762,
  parts: [
  {
    vertices: [
      [-4.045,5.233,-0.55],
      [0.558,6.591,-0.55],
      [4.038,-5.208,-0.55],
      [-0.567,-6.565,-0.55],
      [0.558,6.591,11.508],
      [-4.045,5.233,11.55],
      [4.038,-5.208,11.53],
      [-0.567,-6.565,11.571],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,7],
      [7,6,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.567,-6.577],[4.037,-5.219]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.69,0.52],[3.88,5.53,0.52],[6.54,8.2,0.52],[9.21,10.86,0.52]],
    depth: 0.41,
    arch: 0,
    crown: 11.5,
    sill: false,
    ledge: 3.21,
  },
  {
    line: [[0.558,6.579],[-4.046,5.221]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.69,0.52],[3.88,5.52,0.52],[6.53,8.18,0.52],[9.19,10.84,0.52]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "lindenstraat-64-amsterdam",
  name: "Lindenstraat 64 (Amsterdam)",
  description: "Lindenstraat 64 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00081/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004185?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
