// Noordermarkt 21 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176950",
  origin: [120906.77,488131.78],
  groundHeight: 44.039,
  groundSamplePoints: [[3.037,-6.089],[2.115,-7.471],[3.345,-7.092],[0.885,-7.849]],
  groundNapM: 1.049,
  parts: [
  {
    vertices: [
      [-3.872,4.523,-0.55],
      [1.094,5.863,-0.55],
      [3.869,-4.408,-0.55],
      [3.752,-4.426,-0.55],
      [-1.05,-5.921,-0.55],
      [-1.493,5.166,-0.55],
      [1.443,-5.144,-0.55],
      [1.094,5.863,9.245],
      [-1.493,5.166,13.612],
      [-3.872,4.523,9.466],
      [3.752,-4.426,9.666],
      [3.869,-4.408,9.473],
      [-1.05,-5.921,9.21],
      [1.443,-5.144,13.605],
    ],
    faces: [
      [3,1,2],
      [0,6,4],
      [6,0,5],
      [1,3,5],
      [6,5,3],
      [5,8,7],
      [7,1,5],
      [0,9,5],
      [8,5,9],
      [11,3,2],
      [3,11,10],
      [1,7,2],
      [11,2,7],
      [12,0,4],
      [0,12,9],
      [10,6,3],
      [6,10,13],
      [12,4,6],
      [6,13,12],
      [7,8,10],
      [10,11,7],
      [13,10,8],
      [9,13,8],
      [13,9,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.05,-5.933],[3.87,-4.42]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.72,0.559],[4.8,6.78,0.559],[7.68,9.66,0.559]],
    depth: 0.41,
    arch: 0.35,
    crown: 10.3,
    sill: true,
    ledge: 4.24,
    top: {"center":2.57,"width":4.07,"peak":13.51,"eave":10.15,"form":"hals","depth":0.17},
  },
  {
    line: [[1.095,5.852],[-3.871,4.511]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.72,0.559],[4.8,6.77,0.559],[7.67,9.65,0.559]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "noordermarkt-21-amsterdam",
  name: "Noordermarkt 21 (Amsterdam)",
  description: "Noordermarkt 21 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00552/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003891?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
