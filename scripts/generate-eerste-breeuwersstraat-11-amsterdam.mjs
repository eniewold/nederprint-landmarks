// Eerste Breeuwersstraat 11 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173326",
  origin: [120808.52,488834.77],
  groundHeight: 44.611,
  groundSamplePoints: [[-0.397,-5.262],[1.09,-5.366],[-1.883,-5.157],[-0.47,-6.309]],
  groundNapM: 1.621,
  parts: [
  {
    vertices: [
      [-2.652,4.145,-0.55],
      [2.744,3.754,-0.55],
      [3.25,3.701,-0.55],
      [2.672,-4.122,-0.55],
      [-3.275,-3.704,-0.55],
      [-3.023,-0.651,-0.55],
      [2.744,3.754,14.793],
      [-2.652,4.145,14.872],
      [-3.023,-0.651,14.615],
      [-3.275,-3.704,14.452],
      [2.672,-4.122,14.366],
      [3.25,3.701,14.785],
    ],
    faces: [
      [3,1,2],
      [5,3,4],
      [1,5,0],
      [1,3,5],
      [0,7,6],
      [6,1,0],
      [8,0,5],
      [0,8,7],
      [9,5,4],
      [5,9,8],
      [10,4,3],
      [4,10,9],
      [1,6,11],
      [11,2,1],
      [2,11,10],
      [10,3,2],
      [8,9,10],
      [6,7,8],
      [10,11,6],
      [6,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.249,3.699],[-2.653,4.143]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.45,3.99,0.627],[4.87,7.26,0.58],[8.16,10.54,0.58],[11.44,13.83,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 14.75,
    sill: true,
    ledge: 4.59,
  },
  {
    line: [[-3.275,-3.706],[2.671,-4.124]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.96,0.63],[5.04,7.34,0.58],[8.24,10.53,0.58],[11.43,13.73,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "eerste-breeuwersstraat-11-amsterdam",
  name: "Eerste Breeuwersstraat 11 (Amsterdam)",
  description: "Eerste Breeuwersstraat 11 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_01017/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002534?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
