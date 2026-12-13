// Rozenstraat 137 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173490",
  origin: [120404.34,487268.07],
  groundHeight: 43.837,
  groundSamplePoints: [[2.828,-7.262],[1.77,-7.706],[3.886,-6.818],[3.235,-8.23]],
  groundNapM: 0.847,
  parts: [
  {
    vertices: [
      [-4.382,5.26,-0.55],
      [-0.285,6.899,-0.55],
      [4.422,-5.143,-0.55],
      [0.19,-6.92,-0.55],
      [-0.285,6.899,11.088],
      [-4.382,5.26,11.058],
      [4.422,-5.143,11.144],
      [0.19,-6.92,11.114],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.286,6.913],[-4.382,5.273]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.57,0.72],[3.76,5.3,0.65],[6.31,7.84,0.65],[8.85,10.39,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 11.03,
    sill: false,
    ledge: 3.09,
  },
  {
    line: [[0.19,-6.906],[4.421,-5.129]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.59,0.72],[3.78,5.32,0.65],[6.33,7.88,0.65],[8.89,10.44,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "rozenstraat-137-amsterdam",
  name: "Rozenstraat 137 (Amsterdam)",
  description: "Rozenstraat 137 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_01261/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004425?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
