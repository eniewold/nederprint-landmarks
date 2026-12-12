// Soesterberghof 73 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012122312",
  origin: [127256.44,478626.62],
  groundHeight: 41.815,
  groundSamplePoints: [[-0.353,-6.627],[-1.449,-6.568],[0.744,-6.685],[-0.408,-7.675]],
  groundNapM: -1.175,
  courts: 0,
  parts: [
  {
    vertices: [
      [-1.913,5.387,-0.55],
      [2.477,5.153,-0.55],
      [1.912,-5.394,-0.55],
      [-2.474,-5.162,-0.55],
      [2.477,5.153,11.231],
      [-1.913,5.387,11.239],
      [1.912,-5.394,11.21],
      [-2.474,-5.162,11.218],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.474,-5.162],[1.912,-5.395]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.61,0.72],[3.8,5.37,0.65],[6.38,7.95,0.65],[8.96,10.53,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.17,
    sill: false,
    ledge: 3.13,
  },
];

await canalBuilding(survey, facades, {
  slug: "soesterberghof-73-amsterdam",
  name: "Soesterberghof 73",
  description: "De gevel aan de waterzijde is circa 4,39 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-12_08-17-10_01034/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
