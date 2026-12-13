// Elandsgracht 88 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170186",
  origin: [120466.91,486984.08],
  groundHeight: 43.385,
  groundSamplePoints: [[3.626,-6.947],[2.387,-7.588],[4.865,-6.306],[4.109,-7.88]],
  groundNapM: 0.395,
  parts: [
  {
    vertices: [
      [-5.467,4.437,-0.55],
      [-0.531,7.042,-0.55],
      [5.483,-4.478,-0.55],
      [0.529,-7.043,-0.55],
      [-0.531,7.042,15.527],
      [-5.467,4.437,15.533],
      [5.483,-4.478,15.46],
      [0.529,-7.043,15.467],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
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
    line: [[0.528,-7.03],[5.483,-4.466]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.25,3.96,0.6],[5.04,7.6,0.58],[9.06,11.61,0.58],[12.05,14.61,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 15.42,
    sill: true,
    ledge: 4.76,
  },
  {
    line: [[-0.532,7.055],[-5.468,4.449]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.36,0.6],[4.44,6.37,0.58],[7.27,9.19,0.58],[10.09,12.02,0.58],[12.92,14.85,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "elandsgracht-88-amsterdam",
  name: "Elandsgracht 88 (Amsterdam)",
  description: "Elandsgracht 88 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_10-31-52_00167/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002818?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
