// Loet C. Barnstijnstraat 2–14 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012088753",
  origin: [128860.13,484718.89],
  groundHeight: 43.827,
  groundSamplePoints: [[-14.527,16.201],[17.93,-12.273]],
  groundNapM: 0.837,
  parts: [
  {
    vertices: [
      [-11.74,17.202,-0.55],
      [18.633,-9.427,-0.55],
      [11.765,-17.245,-0.55],
      [-18.636,9.473,-0.55],
      [-11.892,17.156,-0.55],
      [-11.829,17.101,-0.55],
      [11.765,-17.245,7.745],
      [18.633,-9.427,7.824],
      [-11.892,17.156,7.841],
      [-18.636,9.473,7.763],
      [-11.829,17.101,7.841],
      [-11.74,17.202,7.842],
    ],
    faces: [
      [5,1,2],
      [5,3,4],
      [1,5,0],
      [3,5,2],
      [1,7,6],
      [6,2,1],
      [9,4,3],
      [4,9,8],
      [6,3,2],
      [3,6,9],
      [4,8,10],
      [10,5,4],
      [10,0,5],
      [0,10,11],
      [0,11,7],
      [7,1,0],
      [9,6,10],
      [10,8,9],
      [7,11,10],
      [7,10,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[18.633,-9.427],[-11.804,17.257]],
    margin: 0.24,
    bays: 14,
    entrance: 7,
    storeys: [[0.53,3.62,0.72],[4.81,7.15,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 7.79,
    sill: false,
    ledge: 4.14,
  },
];

await canalBuilding(survey, facades, {
  slug: "loet-c-barnstijnstraat-214-amsterdam",
  name: "Loet C. Barnstijnstraat 2–14",
  description: "De gevel aan de waterzijde is circa 40,48 m breed met een uitstekende daklijst. Het model heeft 14 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000165/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
