// Wethouder De Roosplein 168–175 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012088328",
  origin: [127966.66,478621.09],
  groundHeight: 42.092,
  groundSamplePoints: [[0.103,-10.119],[3.181,-10.121],[-2.975,-10.118],[0.103,-11.169]],
  groundNapM: -0.898,
  parts: [
  {
    vertices: [
      [5.53,8.723,-0.55],
      [5.534,3.683,-0.55],
      [6.265,3.683,-0.55],
      [6.261,-8.784,-0.55],
      [-6.052,-8.778,-0.55],
      [-6.056,8.975,-0.55],
      [5.369,8.98,-0.55],
      [5.387,8.726,-0.55],
      [-6.052,-8.778,10.961],
      [6.261,-8.784,10.94],
      [6.265,3.683,10.927],
      [5.534,3.683,10.929],
      [-6.056,8.975,10.943],
      [5.369,8.98,10.924],
      [5.387,8.726,10.924],
      [5.53,8.723,10.923],
    ],
    faces: [
      [1,2,3],
      [1,4,5],
      [5,6,7],
      [7,0,1],
      [4,1,3],
      [5,7,1],
      [9,4,3],
      [4,9,8],
      [2,10,3],
      [9,3,10],
      [1,11,10],
      [10,2,1],
      [12,5,4],
      [4,8,12],
      [5,12,13],
      [13,6,5],
      [6,13,14],
      [14,7,6],
      [7,14,15],
      [15,0,7],
      [0,15,1],
      [11,1,15],
      [9,10,11],
      [12,8,11],
      [14,13,12],
      [11,15,14],
      [9,11,8],
      [11,14,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.052,-8.766],[6.26,-8.772]],
    margin: 0.24,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,3.42,0.72],[4.61,6.93,0.65],[7.94,10.26,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.9,
    sill: false,
    ledge: 3.94,
  },
];

await canalBuilding(survey, facades, {
  slug: "wethouder-de-roosplein-168175-amsterdam",
  name: "Wethouder De Roosplein 168–175",
  description: "De gevel aan de waterzijde is circa 12,31 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-12_10-13-12_00530/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
