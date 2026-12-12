// Recht Boomssloot 35 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182974",
  origin: [121998.48,487332.87],
  groundHeight: 43.988,
  groundSamplePoints: [[-4.852,-5.198],[-3.713,-6.239],[-5.99,-4.156],[-5.56,-5.972]],
  groundNapM: 0.998,
  parts: [
  {
    vertices: [
      [1.7,6.288,-0.55],
      [6.191,2.116,-0.55],
      [-1.664,-6.285,-0.55],
      [-6.218,-2.12,-0.55],
      [-3.877,-4.26,-0.55],
      [3.976,4.173,-0.55],
      [3.976,4.173,19.344],
      [1.7,6.288,14.525],
      [6.191,2.116,14.354],
      [-6.218,-2.12,14.37],
      [-3.877,-4.26,19.289],
      [-1.664,-6.285,14.338],
    ],
    faces: [
      [4,3,0],
      [5,1,2],
      [5,4,0],
      [4,5,2],
      [0,7,5],
      [6,5,7],
      [5,6,8],
      [8,1,5],
      [9,0,3],
      [0,9,7],
      [9,3,4],
      [4,10,9],
      [1,8,11],
      [11,2,1],
      [11,4,2],
      [4,11,10],
      [9,6,7],
      [6,9,10],
      [11,8,10],
      [6,10,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.217,-2.119],[-1.664,-6.284]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,3.89,0.72],[5.08,7.65,0.65],[8.66,11.23,0.65],[12.24,14.81,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.17,
    sill: false,
    ledge: 4.13,
  },
];

await canalBuilding(survey, facades, {
  slug: "recht-boomssloot-35-amsterdam",
  name: "Recht Boomssloot 35",
  description: "De gevel aan de waterzijde is circa 6,17 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_00578/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
