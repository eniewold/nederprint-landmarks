// Laagte Kadijk 41–42 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181551",
  origin: [122820.62,486919.91],
  groundHeight: 44.327,
  groundSamplePoints: [[-2.429,-4.139],[0.267,-5.716],[-5.124,-2.563],[-2.959,-5.046]],
  groundNapM: 1.337,
  parts: [
  {
    vertices: [
      [-3.653,6.147,-0.55],
      [7.13,-0.159,-0.55],
      [3.645,-6.116,-0.55],
      [-7.137,0.189,-0.55],
      [3.645,-6.116,7.221],
      [7.13,-0.159,7.103],
      [-7.137,0.189,7.336],
      [-3.653,6.147,7.218],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [1,5,2],
      [4,2,5],
      [4,3,2],
      [3,4,6],
      [7,0,3],
      [3,6,7],
      [0,7,5],
      [5,1,0],
      [6,4,7],
      [5,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.138,0.179],[3.644,-6.127]],
    margin: 0.44,
    bays: 6,
    entrance: 0,
    storeys: [[0.53,3.32,0.514],[4.51,6.56,0.514]],
    depth: 0.41,
    arch: 0,
    crown: 7.2,
    sill: false,
    ledge: 3.84,
  },
];

await canalBuilding(survey, facades, {
  slug: "laagte-kadijk-4142-amsterdam",
  name: "Laagte Kadijk 41–42 (Amsterdam)",
  description: "Laagte Kadijk 41–42 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 6 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_06-21-49_01680/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004114?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
