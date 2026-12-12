// Oudezijds Achterburgwal 3 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177997",
  origin: [121840.06,487501.77],
  groundHeight: 44.554,
  groundSamplePoints: [[-4.478,2.631],[-3.806,3.776],[-5.151,1.486],[-5.383,3.162]],
  groundNapM: 1.564,
  parts: [
  {
    vertices: [
      [-4.659,-0.34,-0.55],
      [-1.969,4.24,-0.55],
      [4.437,0.559,-0.55],
      [2.254,-4.321,-0.55],
      [3.523,-1.484,-0.55],
      [0.904,-3.544,-0.55],
      [-4.659,-0.34,12.543],
      [0.904,-3.544,6.452],
      [0.904,-3.544,12.695],
      [1.629,-1.377,6.869],
      [1.629,-1.377,12.697],
      [2.254,-4.321,6.683],
      [4.437,0.559,12.749],
      [-1.969,4.24,12.574],
      [3.523,-1.484,7.304],
      [3.523,-1.484,12.742],
    ],
    faces: [
      [4,3,5],
      [5,0,1],
      [1,2,4],
      [4,5,1],
      [7,0,5],
      [7,8,6],
      [0,7,6],
      [9,10,8],
      [8,7,9],
      [7,5,3],
      [3,11,7],
      [1,13,2],
      [12,2,13],
      [6,1,0],
      [1,6,13],
      [4,14,11],
      [11,3,4],
      [10,9,14],
      [14,15,10],
      [2,12,14],
      [14,4,2],
      [15,14,12],
      [7,11,9],
      [14,9,11],
      [6,8,10],
      [12,13,10],
      [10,15,12],
      [6,10,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.969,4.237],[-4.659,-0.343]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.95,0.72],[4.14,6.05,0.65],[7.06,8.96,0.65],[9.97,11.88,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.52,
    sill: false,
    ledge: 3.47,
  },
];

await canalBuilding(survey, facades, {
  slug: "oudezijds-achterburgwal-3-amsterdam",
  name: "Oudezijds Achterburgwal 3",
  description: "De gevel aan de waterzijde is circa 5,31 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_01550/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
