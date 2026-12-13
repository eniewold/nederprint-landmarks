// Westeinde 6 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178342",
  origin: [121705.33,485803.69],
  groundHeight: 43.398,
  groundSamplePoints: [[-8.369,-2.164],[-8.874,-0.172],[-7.865,-4.156],[-9.387,-2.421]],
  groundNapM: 0.408,
  parts: [
  {
    vertices: [
      [6.036,5.795,-0.55],
      [8.088,-2.16,-0.55],
      [-6.052,-5.828,-0.55],
      [-8.068,2.14,-0.55],
      [-0.822,4.017,-0.55],
      [1.298,-3.921,-0.55],
      [1.298,-3.921,15.742],
      [8.088,-2.16,13.549],
      [-6.052,-5.828,13.446],
      [-8.068,2.14,13.509],
      [-0.822,4.017,15.772],
      [6.036,5.795,13.558],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [7,5,1],
      [5,7,6],
      [8,2,5],
      [5,6,8],
      [8,3,2],
      [3,8,9],
      [3,9,4],
      [10,4,9],
      [0,11,7],
      [7,1,0],
      [4,10,11],
      [11,0,4],
      [8,6,10],
      [10,9,8],
      [6,7,11],
      [11,10,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[8.088,-2.148],[6.036,5.806]],
    margin: 0.44,
    bays: 3,
    entrance: 0,
    storeys: [[0.53,3.74,0.616],[4.82,6.96,0.58],[7.86,10.0,0.58],[10.9,13.04,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 13.68,
    sill: true,
    ledge: 4.26,
  },
  {
    line: [[-8.069,2.151],[-6.052,-5.816]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.71,0.616],[4.79,6.91,0.58],[7.81,9.92,0.58],[10.82,12.94,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "westeinde-6-amsterdam",
  name: "Westeinde 6 (Amsterdam)",
  description: "Westeinde 6 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_01020/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004847?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
