// Egelantiersstraat 151 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174624",
  origin: [120382.12,487672.63],
  groundHeight: 43.382,
  groundSamplePoints: [[-2.106,6.041],[-1.179,6.341],[-3.034,5.741],[-2.429,7.04]],
  groundNapM: 0.392,
  parts: [
  {
    vertices: [
      [3.549,-4.129,-0.55],
      [-0.138,-5.389,-0.55],
      [-3.543,4.147,-0.55],
      [0.168,5.346,-0.55],
      [-0.138,-5.389,11.692],
      [3.549,-4.129,11.747],
      [0.168,5.346,11.73],
      [-3.543,4.147,11.674],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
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
    line: [[0.164,5.356],[-3.546,4.157]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.73,0.72],[3.92,5.61,0.65],[6.62,8.31,0.65],[9.32,11.01,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 11.65,
    sill: false,
    ledge: 3.25,
  },
  {
    line: [[-0.142,-5.378],[3.545,-4.119]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.73,0.72],[3.92,5.62,0.65],[6.63,8.32,0.65],[9.33,11.02,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "egelantiersstraat-151-amsterdam",
  name: "Egelantiersstraat 151 (Amsterdam)",
  description: "Egelantiersstraat 151 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00806/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002804?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
