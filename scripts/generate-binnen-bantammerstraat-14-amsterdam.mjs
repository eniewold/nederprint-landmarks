// Binnen Bantammerstraat 14 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181784",
  origin: [121964.92,487436.01],
  groundHeight: 44.849,
  groundSamplePoints: [[1.633,2.113],[0.917,2.627],[2.35,1.6],[2.245,2.967]],
  groundNapM: 1.859,
  parts: [
  {
    vertices: [
      [2.279,-0.007,-0.55],
      [0.409,-2.114,-0.55],
      [-2.221,0.207,-0.55],
      [-0.587,2.048,-0.55],
      [0.409,-2.114,10.975],
      [2.279,-0.007,10.952],
      [-0.587,2.048,10.888],
      [-2.221,0.207,10.908],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,1],
      [4,1,5],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [6,3,2],
      [2,7,6],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.279,-0.011],[-0.586,2.044]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.96,0.72],[5.04,7.18,0.58],[8.08,10.23,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 10.87,
    sill: true,
    ledge: 4.48,
  },
];

await canalBuilding(survey, facades, {
  slug: "binnen-bantammerstraat-14-amsterdam",
  name: "Binnen Bantammerstraat 14 (Amsterdam)",
  description: "Binnen Bantammerstraat 14 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_00621/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002939?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
