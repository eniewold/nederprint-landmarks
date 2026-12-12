// Pand bij Singelgracht (162498) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012162498",
  origin: [120712.47,486062.73],
  groundHeight: 43.272,
  groundSamplePoints: [[5.593,4.785],[6.253,5.601],[4.525,5.649],[3.457,6.514]],
  groundNapM: 0.282,
  courts: 0,
  voids: "Delen binnen de BAG-omtrek zonder bevestigd dak zijn opengelaten. Dit betreft circa 5 m².",
  parts: [
  {
    vertices: [
      [-0.816,-5.324,-0.55],
      [-5.044,-1.806,-0.55],
      [1.541,6.325,-0.55],
      [5.812,2.867,-0.55],
      [4.765,1.573,-0.55],
      [5.545,3.082,-0.55],
      [4.22,1.308,16.17],
      [5.812,2.867,16.14],
      [5.545,3.082,11.509],
      [5.545,3.082,16.171],
      [4.22,1.308,11.496],
      [1.541,6.325,11.493],
      [4.765,1.573,11.5],
      [4.765,1.573,16.145],
      [-5.044,-1.806,11.432],
      [-0.816,-5.324,11.449],
    ],
    faces: [
      [1,4,0],
      [4,2,5],
      [4,5,3],
      [2,4,1],
      [8,9,7],
      [3,5,8],
      [8,7,3],
      [6,8,10],
      [8,6,9],
      [2,11,5],
      [8,5,11],
      [13,10,12],
      [10,13,6],
      [14,2,1],
      [2,14,11],
      [4,12,15],
      [15,0,4],
      [3,7,12],
      [12,4,3],
      [13,12,7],
      [14,1,0],
      [0,15,14],
      [9,6,13],
      [13,7,9],
      [8,11,10],
      [15,12,10],
      [14,10,11],
      [15,10,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.811,2.871],[1.54,6.329]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,4.45,0.72],[5.28,7.6,0.58],[8.76,11.09,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 11.45,
    sill: true,
    ledge: 4.69,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-singelgracht-162498-amsterdam",
  name: "Pand bij Singelgracht (162498)",
  description: "De gevel aan de waterzijde is circa 5,5 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_06-43-08_00757/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
