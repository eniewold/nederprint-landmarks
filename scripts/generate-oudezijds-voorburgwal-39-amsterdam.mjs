// Oudezijds Voorburgwal 39 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177982",
  origin: [121797.23,487516.14],
  groundHeight: 44.046,
  groundSamplePoints: [[-8.478,5.284],[-9.146,4.314],[-7.811,6.254],[-9.343,5.879]],
  groundNapM: 1.056,
  parts: [
  {
    vertices: [
      [8.635,-2.52,-0.55],
      [6.118,-6.492,-0.55],
      [-8.701,2.582,-0.55],
      [-6.03,6.463,-0.55],
      [2.973,-4.566,-0.55],
      [5.283,-0.466,-0.55],
      [7.793,-3.848,-0.55],
      [-8.701,2.582,14.573],
      [2.973,-4.566,9.017],
      [2.973,-4.566,14.508],
      [4.416,-2.004,8.873],
      [4.416,-2.004,14.374],
      [6.118,-6.492,8.99],
      [4.416,-2.004,5.822],
      [5.283,-0.466,5.76],
      [5.283,-0.466,14.294],
      [-6.03,6.463,14.356],
      [7.793,-3.848,5.884],
      [7.793,-3.848,8.835],
      [8.635,-2.52,5.829],
    ],
    faces: [
      [4,2,3],
      [6,5,0],
      [6,1,4],
      [5,4,3],
      [5,6,4],
      [8,2,4],
      [8,9,7],
      [2,8,7],
      [10,11,8],
      [9,8,11],
      [12,4,1],
      [4,12,8],
      [14,15,10],
      [10,13,14],
      [11,10,15],
      [3,16,14],
      [14,5,3],
      [15,14,16],
      [16,3,2],
      [2,7,16],
      [17,18,12],
      [1,6,17],
      [17,12,1],
      [0,19,6],
      [17,6,19],
      [13,10,17],
      [18,17,10],
      [5,14,0],
      [19,0,14],
      [11,15,16],
      [7,9,11],
      [11,16,7],
      [8,12,10],
      [18,10,12],
      [13,17,14],
      [19,14,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.031,6.459],[-8.701,2.579]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.96,0.72],[5.04,7.33,0.58],[8.23,10.53,0.58],[11.43,13.72,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 14.36,
    sill: true,
    ledge: 4.48,
  },
];

await canalBuilding(survey, facades, {
  slug: "oudezijds-voorburgwal-39-amsterdam",
  name: "Oudezijds Voorburgwal 39",
  description: "De gevel aan de waterzijde is circa 4,71 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_01781/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
