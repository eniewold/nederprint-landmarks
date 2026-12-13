// Derde Leliedwarsstraat 12 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168092",
  origin: [120389.29,487550.29],
  groundHeight: 43.213,
  groundSamplePoints: [[3.98,1.447],[3.661,2.263],[4.3,0.631],[4.958,1.83]],
  groundNapM: 0.223,
  parts: [
  {
    vertices: [
      [-3.361,0.64,-0.55],
      [2.087,2.577,-0.55],
      [2.644,1.156,-0.55],
      [2.623,1.056,-0.55],
      [2.691,1.035,-0.55],
      [3.366,-0.687,-0.55],
      [-2.078,-2.581,-0.55],
      [2.087,2.577,11.306],
      [-3.361,0.64,11.411],
      [-2.078,-2.581,11.427],
      [3.366,-0.687,11.323],
      [2.644,1.156,11.313],
      [2.623,1.056,11.315],
      [2.691,1.035,11.314],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [3,6,0],
      [1,3,0],
      [6,3,5],
      [0,8,7],
      [7,1,0],
      [8,0,6],
      [6,9,8],
      [10,6,5],
      [6,10,9],
      [1,7,2],
      [11,2,7],
      [2,11,3],
      [12,3,11],
      [3,12,13],
      [13,4,3],
      [4,13,5],
      [10,5,13],
      [8,9,12],
      [11,7,12],
      [10,13,12],
      [8,12,7],
      [10,12,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.362,-0.677],[2.084,2.587]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.12,0.72],[5.2,7.47,0.58],[8.37,10.64,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 11.28,
    sill: true,
    ledge: 4.64,
  },
  {
    line: [[-3.365,0.649],[-2.082,-2.571]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.15,0.72],[5.23,7.53,0.58],[8.43,10.73,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "derde-leliedwarsstraat-12-amsterdam",
  name: "Derde Leliedwarsstraat 12 (Amsterdam)",
  description: "Derde Leliedwarsstraat 12 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00616/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002609?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
