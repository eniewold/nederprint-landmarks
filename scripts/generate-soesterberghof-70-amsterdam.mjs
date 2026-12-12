// Soesterberghof 70 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012092946",
  origin: [127269.6,478625.91],
  groundHeight: 41.69,
  groundSamplePoints: [[-0.356,-6.616],[0.74,-6.674],[-1.452,-6.557],[-0.412,-7.664]],
  groundNapM: -1.3,
  courts: 0,
  parts: [
  {
    vertices: [
      [-1.912,5.392,-0.55],
      [2.473,5.157,-0.55],
      [1.908,-5.384,-0.55],
      [-2.477,-5.15,-0.55],
      [2.473,5.157,11.343],
      [-1.912,5.392,11.335],
      [1.908,-5.384,11.351],
      [-2.477,-5.15,11.344],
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
    line: [[-2.477,-5.151],[1.908,-5.384]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.64,0.72],[3.83,5.44,0.65],[6.45,8.05,0.65],[9.06,10.67,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.31,
    sill: false,
    ledge: 3.16,
  },
];

await canalBuilding(survey, facades, {
  slug: "soesterberghof-70-amsterdam",
  name: "Soesterberghof 70",
  description: "De gevel aan de waterzijde is circa 4,39 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-12_08-17-10_01036/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
