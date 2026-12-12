// Marnixplein 5 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174815",
  origin: [120391.93,487864.09],
  groundHeight: 43.761,
  groundSamplePoints: [[-3.031,1.139],[-0.257,-3.349]],
  groundNapM: 0.771,
  parts: [
  {
    vertices: [
      [1.112,-2.44,-0.55],
      [-2.406,-1.081,-0.55],
      [-1.117,2.398,-0.55],
      [2.423,1.07,-0.55],
      [-2.406,-1.081,3.508],
      [1.112,-2.44,3.475],
      [2.423,1.07,3.525],
      [-1.117,2.398,3.558],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.109,-2.43],[2.42,1.08]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.81,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 3.45,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixplein-5-amsterdam",
  name: "Marnixplein 5",
  description: "De gevel aan de waterzijde is circa 3,75 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_01065/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
