// Egelantiersstraat 34 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173689",
  origin: [120745.25,487830.23],
  groundHeight: 43.493,
  groundSamplePoints: [[3.843,1.508],[3.486,2.415],[4.2,0.6],[4.82,1.892]],
  groundNapM: 0.503,
  parts: [
  {
    vertices: [
      [-3.291,0.806,-0.55],
      [1.875,2.836,-0.55],
      [3.302,-0.793,-0.55],
      [-1.862,-2.824,-0.55],
      [0.566,-1.869,-0.55],
      [-0.775,1.795,-0.55],
      [-0.775,1.795,10.208],
      [-3.291,0.806,6.33],
      [1.875,2.836,6.139],
      [3.302,-0.793,5.984],
      [-1.862,-2.824,6.441],
      [0.566,-1.869,10.185],
    ],
    faces: [
      [4,3,0],
      [2,5,1],
      [5,2,4],
      [5,4,0],
      [0,7,5],
      [6,5,7],
      [5,6,8],
      [8,1,5],
      [1,8,9],
      [9,2,1],
      [7,0,3],
      [3,10,7],
      [9,4,2],
      [4,9,11],
      [10,3,4],
      [4,11,10],
      [8,6,9],
      [11,9,6],
      [7,11,6],
      [11,7,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.3,-0.801],[1.873,2.829]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.56,0.72],[4.64,6.1,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 6.74,
    sill: true,
    ledge: 4.08,
  },
  {
    line: [[-3.292,0.798],[-1.864,-2.832]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.77,0.72],[4.85,6.43,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "egelantiersstraat-34-amsterdam",
  name: "Egelantiersstraat 34 (Amsterdam)",
  description: "Egelantiersstraat 34 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002804?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
