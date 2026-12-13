// Kraijenhoffstraat 18 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012185487",
  origin: [123821.1,486881.61],
  groundHeight: 43.949,
  groundSamplePoints: [[-4.232,4.253],[-6.111,2.385],[-2.352,6.121],[-4.972,4.998]],
  groundNapM: 0.959,
  parts: [
  {
    vertices: [
      [0.479,7.042,-0.55],
      [7.031,0.455,-0.55],
      [-0.488,-7.018,-0.55],
      [-7.038,-0.431,-0.55],
      [7.031,0.455,10.208],
      [0.479,7.042,10.233],
      [-0.488,-7.018,10.197],
      [-7.038,-0.431,10.223],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [6,2,1],
      [1,4,6],
      [3,7,0],
      [5,0,7],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.479,7.032],[-7.039,-0.441]],
    margin: 0.44,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,3.18,0.613],[4.37,6.45,0.613],[7.46,9.54,0.613]],
    depth: 0.41,
    arch: 0,
    crown: 10.18,
    sill: false,
    ledge: 3.7,
  },
  {
    line: [[-0.488,-7.028],[7.03,0.445]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,3.17,0.613],[4.36,6.44,0.613],[7.45,9.52,0.613]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "kraijenhoffstraat-18-amsterdam",
  name: "Kraijenhoffstraat 18 (Amsterdam)",
  description: "Kraijenhoffstraat 18 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-10-01_07-53-31_00142/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004056?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
