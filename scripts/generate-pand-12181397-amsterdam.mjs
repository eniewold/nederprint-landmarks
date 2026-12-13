// Pand 12181397 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181397",
  origin: [122815.22,486222.46],
  groundHeight: 42.967,
  groundSamplePoints: [[-0.979,3.127],[-2.522,2.645],[0.564,3.609],[-1.292,4.129]],
  groundNapM: -0.023,
  parts: [
  {
    vertices: [
      [-3.665,0.874,-0.55],
      [2.507,2.801,-0.55],
      [3.658,-0.885,-0.55],
      [-2.514,-2.812,-0.55],
      [2.507,2.801,3.181],
      [-3.665,0.874,3.177],
      [3.658,-0.885,2.708],
      [-2.514,-2.812,2.704],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,7],
      [7,6,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.509,2.802],[-3.663,0.875]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.47,0.663]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.512,-2.812],[3.66,-0.885]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.09,0.663]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181397-amsterdam",
  name: "Pand 12181397 (Amsterdam)",
  description: "Pand 12181397 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_10-17-35_00084/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
