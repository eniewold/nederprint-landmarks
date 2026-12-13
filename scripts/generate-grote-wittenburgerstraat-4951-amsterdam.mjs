// Grote Wittenburgerstraat 49–51 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170332",
  origin: [123236.59,487148.28],
  groundHeight: 43.956,
  groundSamplePoints: [[-4.968,4.973],[-7.944,1.988],[-1.992,7.958],[-5.712,5.714]],
  groundNapM: 0.966,
  parts: [
  {
    vertices: [
      [-1.931,-9.984,-0.55],
      [-9.964,-1.939,-0.55],
      [1.94,10.001,-0.55],
      [9.973,1.956,-0.55],
      [-9.964,-1.939,13.986],
      [-1.931,-9.984,14.005],
      [9.973,1.956,14.011],
      [1.94,10.001,13.991],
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
    line: [[-1.932,-9.994],[9.972,1.946]],
    margin: 0.44,
    bays: 6,
    entrance: 3,
    storeys: [[0.53,3.31,0.647],[4.5,6.77,0.647],[7.78,10.05,0.647],[11.06,13.33,0.647]],
    depth: 0.41,
    arch: 0,
    crown: 13.97,
    sill: false,
    ledge: 3.83,
  },
  {
    line: [[1.94,9.99],[-9.964,-1.95]],
    margin: 0.44,
    bays: 6,
    entrance: -1,
    storeys: [[0.53,3.3,0.647],[4.49,6.76,0.647],[7.77,10.03,0.647],[11.04,13.31,0.647]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "grote-wittenburgerstraat-4951-amsterdam",
  name: "Grote Wittenburgerstraat 49–51 (Amsterdam)",
  description: "Grote Wittenburgerstraat 49–51 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 6 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_07-14-50_01303/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003765?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
