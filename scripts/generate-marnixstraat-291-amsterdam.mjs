// Marnixstraat 291 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168446",
  origin: [120243.08,487506.97],
  groundHeight: 44.204,
  groundSamplePoints: [[9.938,-2.462],[10.153,-1.498],[9.723,-3.426]],
  groundNapM: 1.214,
  parts: [
  {
    vertices: [
      [8.195,-4.105,-0.55],
      [-9.257,0.289,-0.55],
      [-7.986,4.04,-0.55],
      [8.877,-0.206,-0.55],
      [8.867,-0.256,-0.55],
      [9.044,-0.297,-0.55],
      [-8.61,2.198,-0.55],
      [8.666,-1.993,-0.55],
      [8.195,-4.105,4.245],
      [8.666,-1.993,7.482],
      [-8.61,2.198,7.471],
      [-9.257,0.289,4.465],
      [-7.986,4.04,4.41],
      [9.044,-0.297,4.736],
      [8.867,-0.256,4.739],
      [8.877,-0.206,4.658],
    ],
    faces: [
      [0,1,6],
      [4,2,3],
      [4,5,7],
      [7,0,6],
      [2,4,6],
      [4,7,6],
      [7,9,8],
      [8,0,7],
      [11,6,1],
      [6,11,10],
      [8,1,0],
      [1,8,11],
      [12,2,6],
      [6,10,12],
      [5,13,7],
      [9,7,13],
      [3,15,4],
      [14,4,15],
      [2,12,3],
      [15,3,12],
      [4,14,13],
      [13,5,4],
      [10,8,9],
      [8,10,11],
      [10,9,12],
      [15,12,14],
      [13,14,9],
      [14,12,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[8.191,-4.096],[9.05,-0.241]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.45,0.72],[3.64,4.8,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 5.44,
    sill: false,
    ledge: 2.97,
  },
  {
    line: [[-7.99,4.049],[-9.262,0.298]],
    margin: 0.32,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.35,0.65],[3.51,4.61,0.65]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-291-amsterdam",
  name: "Marnixstraat 291",
  description: "De gevel aan de waterzijde is circa 3,95 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_01009/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
