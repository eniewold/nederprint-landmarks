// Oudezijds Achterburgwal 169 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178644",
  origin: [121599.43,487133.21],
  groundHeight: 43.813,
  groundSamplePoints: [[-6.093,2.866],[-5.628,3.709],[-6.558,2.024],[-7.012,3.374]],
  groundNapM: 0.823,
  parts: [
  {
    vertices: [
      [5.715,-0.457,-0.55],
      [4.143,-3.955,-0.55],
      [-3.98,3.898,-0.55],
      [-3.712,3.778,-0.55],
      [-5.825,0.556,-0.55],
      [4.998,-2.052,-0.55],
      [-4.604,2.402,15.507],
      [-4.604,2.402,5.965],
      [-5.825,0.556,5.933],
      [-5.825,0.556,12.333],
      [4.143,-3.955,12.682],
      [-3.98,3.898,5.96],
      [4.998,-2.052,15.704],
      [5.715,-0.457,12.758],
      [-3.712,3.778,12.776],
      [-3.712,3.778,5.988],
    ],
    faces: [
      [5,3,0],
      [5,1,4],
      [3,4,2],
      [3,5,4],
      [9,7,8],
      [7,9,6],
      [8,4,1],
      [8,10,9],
      [10,8,1],
      [8,2,4],
      [2,8,11],
      [5,12,10],
      [10,1,5],
      [0,13,5],
      [12,5,13],
      [14,15,7],
      [7,6,14],
      [2,11,3],
      [15,3,11],
      [15,14,13],
      [0,3,15],
      [15,13,0],
      [8,7,11],
      [15,11,7],
      [10,6,9],
      [6,10,12],
      [6,12,14],
      [13,14,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.981,3.899],[-5.841,0.529]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.19,0.72],[4.38,6.53,0.65],[7.54,9.68,0.65],[10.69,12.84,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.48,
    sill: false,
    ledge: 3.71,
  },
];

await canalBuilding(survey, facades, {
  slug: "oudezijds-achterburgwal-169-amsterdam",
  name: "Oudezijds Achterburgwal 169",
  description: "De gevel aan de waterzijde is circa 3,85 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_01457/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
