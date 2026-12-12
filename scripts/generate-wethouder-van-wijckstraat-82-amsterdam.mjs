// Wethouder Van Wijckstraat 82 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012129529",
  origin: [128161.28,478626.68],
  groundHeight: 42.078,
  groundSamplePoints: [[0.846,-6.493],[1.744,-6.493],[-0.051,-6.493],[0.846,-7.543]],
  groundNapM: -0.912,
  parts: [
  {
    vertices: [
      [-2.755,4.849,-0.55],
      [2.645,4.849,-0.55],
      [2.642,-5.155,-0.55],
      [-0.949,-5.155,-0.55],
      [-0.949,-4.245,-0.55],
      [-2.756,-4.244,-0.55],
      [2.642,-5.155,8.255],
      [2.645,4.849,8.251],
      [-2.755,4.849,8.242],
      [-2.756,-4.244,8.246],
      [-0.949,-4.245,8.249],
      [-0.949,-5.155,8.249],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [4,5,0],
      [1,4,0],
      [0,8,1],
      [7,1,8],
      [8,0,5],
      [5,9,8],
      [9,5,4],
      [4,10,9],
      [10,4,3],
      [3,11,10],
      [11,3,2],
      [2,6,11],
      [1,7,2],
      [6,2,7],
      [10,11,6],
      [8,9,10],
      [6,7,10],
      [8,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.757,-4.233],[2.642,-5.143]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.52,0.72],[3.71,5.14,0.65],[6.15,7.57,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.21,
    sill: false,
    ledge: 3.04,
  },
];

await canalBuilding(survey, facades, {
  slug: "wethouder-van-wijckstraat-82-amsterdam",
  name: "Wethouder Van Wijckstraat 82",
  description: "De gevel aan de waterzijde is circa 5,48 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-12_12-30-50_00323/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
