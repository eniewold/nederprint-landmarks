// Nieuwendijk 70 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178324",
  origin: [121572.49,487826.81],
  groundHeight: 45.309,
  groundSamplePoints: [[11.237,1.587],[11.852,0.527],[10.623,2.647],[12.146,2.114]],
  groundNapM: 2.319,
  parts: [
  {
    vertices: [
      [11.299,-1.225,-0.55],
      [-9.969,-3.014,-0.55],
      [-10.409,1.275,-0.55],
      [8.841,3.015,-0.55],
      [-1.667,2.065,-0.55],
      [-1.441,-2.298,-0.55],
      [8.841,3.015,11.699],
      [-1.667,2.065,11.552],
      [-1.441,-2.298,14.319],
      [-1.441,-2.298,11.964],
      [-1.667,2.065,14.27],
      [-10.409,1.275,14.255],
      [11.299,-1.225,12.15],
      [-9.969,-3.014,14.304],
    ],
    faces: [
      [5,3,0],
      [2,5,1],
      [5,2,4],
      [3,5,4],
      [4,7,3],
      [6,3,7],
      [7,10,9],
      [8,9,10],
      [2,11,7],
      [7,4,2],
      [10,7,11],
      [3,6,0],
      [12,0,6],
      [11,2,1],
      [1,13,11],
      [9,5,0],
      [0,12,9],
      [9,1,5],
      [9,8,13],
      [1,9,13],
      [6,7,9],
      [9,12,6],
      [10,11,8],
      [13,8,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[11.299,-1.21],[8.84,3.03]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.76,0.533],[3.95,5.67,0.533],[6.68,8.4,0.533],[9.41,11.12,0.533]],
    depth: 0.41,
    arch: 0,
    crown: 11.76,
    sill: false,
    ledge: 3.28,
  },
  {
    line: [[-10.41,1.29],[-9.97,-3.0]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.68,0.72],[3.87,5.54,0.65],[6.55,8.22,0.65],[9.23,10.9,0.65],[11.91,13.59,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwendijk-70-amsterdam",
  name: "Nieuwendijk 70 (Amsterdam)",
  description: "Nieuwendijk 70 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250120_0926_Track01_Sphere_00012/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003873?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
