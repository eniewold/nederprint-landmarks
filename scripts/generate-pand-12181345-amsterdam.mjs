// Pand 12181345 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181345",
  origin: [122864.59,486237.87],
  groundHeight: 43.157,
  groundSamplePoints: [[-0.977,3.133],[-2.52,2.651],[0.566,3.615],[-1.29,4.135]],
  groundNapM: 0.167,
  parts: [
  {
    vertices: [
      [2.508,2.808,-0.55],
      [3.659,-0.88,-0.55],
      [-2.512,-2.807,-0.55],
      [-3.664,0.881,-0.55],
      [-2.512,-2.807,2.956],
      [3.659,-0.88,3.009],
      [-3.664,0.881,3.128],
      [2.508,2.808,3.181],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,2,1],
      [1,5,4],
      [4,3,2],
      [3,4,6],
      [3,6,0],
      [7,0,6],
      [0,7,5],
      [5,1,0],
      [6,4,5],
      [5,7,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.511,2.808],[-3.661,0.881]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.45,0.663]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.51,-2.806],[3.662,-0.879]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.31,0.663]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181345-amsterdam",
  name: "Pand 12181345 (Amsterdam)",
  description: "Pand 12181345 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_10-17-35_00073/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
