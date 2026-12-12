// Westzaanstraat 49–51 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012081711",
  origin: [120608.71,489032.62],
  groundHeight: 44.289,
  groundSamplePoints: [[4.143,-0.902],[3.555,-3.589],[4.73,1.785],[5.169,-1.126]],
  groundNapM: 1.299,
  parts: [
  {
    vertices: [
      [4.0,4.764,-0.55],
      [1.649,-5.984,-0.55],
      [-3.991,-4.75,-0.55],
      [-1.658,5.991,-0.55],
      [1.649,-5.984,14.964],
      [4.0,4.764,15.106],
      [-1.658,5.991,14.803],
      [-3.991,-4.75,14.661],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,4],
      [4,1,0],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [7,3,2],
      [3,7,6],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.649,-5.987],[3.999,4.76]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,2.82,0.72],[4.01,5.83,0.65],[6.84,8.65,0.65],[9.66,11.47,0.65],[12.48,14.3,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.94,
    sill: false,
    ledge: 3.34,
  },
];

await canalBuilding(survey, facades, {
  slug: "westzaanstraat-4951-amsterdam",
  name: "Westzaanstraat 49–51",
  description: "De gevel aan de waterzijde is circa 11,0 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_29_07_20_07_00132/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
