// Nassaukade 140 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012158752",
  origin: [120041.2,487313.18],
  groundHeight: 43.863,
  groundSamplePoints: [[7.533,-2.244],[8.162,-0.823],[6.904,-3.665],[8.493,-2.669]],
  groundNapM: 0.873,
  parts: [
  {
    vertices: [
      [7.558,1.142,-0.55],
      [5.04,-4.541,-0.55],
      [-7.325,-1.34,-0.55],
      [-5.152,4.678,-0.55],
      [-4.624,4.488,-0.55],
      [4.108,2.09,-0.55],
      [2.256,-3.822,-0.55],
      [-4.624,4.488,17.513],
      [-5.152,4.678,17.528],
      [4.108,2.09,17.269],
      [4.108,2.09,14.602],
      [-7.325,-1.34,17.551],
      [2.256,-3.822,14.301],
      [2.256,-3.822,17.285],
      [5.04,-4.541,14.226],
      [7.558,1.142,14.507],
    ],
    faces: [
      [5,0,1],
      [4,6,2],
      [2,3,4],
      [6,5,1],
      [5,6,4],
      [3,8,7],
      [7,4,3],
      [4,7,10],
      [10,5,4],
      [9,10,7],
      [12,2,6],
      [12,13,11],
      [2,12,11],
      [8,3,2],
      [2,11,8],
      [0,15,14],
      [14,1,0],
      [10,9,13],
      [13,12,10],
      [14,6,1],
      [6,14,12],
      [5,10,15],
      [15,0,5],
      [8,11,7],
      [13,9,7],
      [13,7,11],
      [12,14,10],
      [15,10,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.04,-4.539],[7.557,1.145]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.69,0.72],[3.88,5.55,0.65],[6.56,8.24,0.65],[9.25,10.93,0.65],[11.94,13.62,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.26,
    sill: false,
    ledge: 3.21,
  },
];

await canalBuilding(survey, facades, {
  slug: "nassaukade-140-amsterdam",
  name: "Nassaukade 140",
  description: "De gevel aan de waterzijde is circa 6,22 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_08-56-14_01106/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
