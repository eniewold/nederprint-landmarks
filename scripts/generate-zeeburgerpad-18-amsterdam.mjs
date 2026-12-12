// Zeeburgerpad 18 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180830",
  origin: [123883.62,486662.68],
  groundHeight: 43.655,
  groundSamplePoints: [[-0.154,11.619],[-5.304,11.565],[4.996,11.672]],
  groundNapM: 0.665,
  parts: [
  {
    vertices: [
      [10.419,-10.171,-0.55],
      [-10.15,-10.371,-0.55],
      [-10.439,10.172,-0.55],
      [10.16,10.385,-0.55],
      [-10.15,-10.371,4.162],
      [10.419,-10.171,4.127],
      [10.16,10.385,4.162],
      [-10.439,10.172,4.196],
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
    line: [[10.16,10.376],[-10.44,10.162]],
    margin: 0.24,
    bays: 7,
    entrance: 3,
    storeys: [[0.53,3.49,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 4.13,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "zeeburgerpad-18-amsterdam",
  name: "Zeeburgerpad 18",
  description: "De gevel aan de waterzijde is circa 20,6 m breed met een uitstekende daklijst. Het model heeft 7 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001983/pano_0001_000174/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
