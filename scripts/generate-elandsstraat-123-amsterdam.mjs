// Elandsstraat 123 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168964",
  origin: [120460.78,487044.37],
  groundHeight: 43.504,
  groundSamplePoints: [[-2.655,6.029],[-3.702,5.522],[-1.607,6.537],[-3.113,6.974]],
  groundNapM: 0.514,
  parts: [
  {
    vertices: [
      [-4.159,3.786,-0.55],
      [0.03,5.818,-0.55],
      [4.173,-3.826,-0.55],
      [-0.025,-5.834,-0.55],
      [0.03,5.818,9.369],
      [-4.159,3.786,9.196],
      [4.173,-3.826,9.344],
      [-0.025,-5.834,9.172],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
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
    line: [[0.029,5.83],[-4.16,3.799]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.81,3.13,0.72],[3.79,5.55,0.65],[6.68,8.44,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 9.19,
    sill: false,
    ledge: 3.37,
  },
  {
    line: [[-0.025,-5.823],[4.172,-3.813]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.84,0.72],[4.03,5.78,0.65],[6.79,8.53,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "elandsstraat-123-amsterdam",
  name: "Elandsstraat 123 (Amsterdam)",
  description: "Elandsstraat 123 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_10-31-52_00020/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002819?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
