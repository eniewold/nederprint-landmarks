// Valckenierstraat 10 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170301",
  origin: [122448.36,486104.61],
  groundHeight: 43.286,
  groundSamplePoints: [[-1.376,4.101],[-3.04,3.547],[0.288,4.656],[-1.708,5.098]],
  groundNapM: 0.296,
  parts: [
  {
    vertices: [
      [4.256,-1.73,-0.55],
      [-2.382,-3.927,-0.55],
      [-4.281,1.716,-0.55],
      [2.375,3.932,-0.55],
      [-2.382,-3.927,2.771],
      [4.256,-1.73,2.775],
      [2.375,3.932,2.848],
      [-4.281,1.716,2.844],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.379,3.929],[-4.278,1.712]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.16,0.694]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-4.278,1.712],[-2.379,-3.931]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.11,0.629]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.379,-3.931],[4.259,-1.733]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.1,0.692]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "valckenierstraat-10-amsterdam",
  name: "Valckenierstraat 10 (Amsterdam)",
  description: "Valckenierstraat 10 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_02674/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005250?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
