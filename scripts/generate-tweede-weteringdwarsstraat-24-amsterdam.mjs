// Tweede Weteringdwarsstraat 24 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177375",
  origin: [121032.78,486067.81],
  groundHeight: 43.913,
  groundSamplePoints: [[0.915,4.496],[0.02,4.688],[1.136,5.522],[0.241,5.715]],
  groundNapM: 0.923,
  parts: [
  {
    vertices: [
      [-2.448,-2.874,-0.55],
      [-1.159,3.556,-0.55],
      [2.41,2.897,-0.55],
      [2.42,2.787,-0.55],
      [1.143,-3.593,-0.55],
      [-1.159,3.556,12.13],
      [-2.448,-2.874,12.066],
      [2.41,2.897,12.114],
      [2.42,2.787,12.112],
      [1.143,-3.593,12.05],
    ],
    faces: [
      [3,1,2],
      [0,3,4],
      [3,0,1],
      [6,1,0],
      [1,6,5],
      [1,5,7],
      [7,2,1],
      [2,7,8],
      [8,3,2],
      [9,0,4],
      [0,9,6],
      [3,8,9],
      [9,4,3],
      [5,6,8],
      [8,7,5],
      [9,8,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.421,2.791],[-1.159,3.561]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.38,0.72],[5.46,8.0,0.58],[8.9,11.43,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 12.07,
    sill: true,
    ledge: 4.9,
  },
  {
    line: [[-2.447,-2.869],[1.143,-3.588]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.36,0.72],[5.44,7.96,0.58],[8.86,11.38,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "tweede-weteringdwarsstraat-24-amsterdam",
  name: "Tweede Weteringdwarsstraat 24 (Amsterdam)",
  description: "Tweede Weteringdwarsstraat 24 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_00532/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002601?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
