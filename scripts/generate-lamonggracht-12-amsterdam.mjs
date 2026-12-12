// Lamonggracht 12 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012061753",
  origin: [123676.4,487983.09],
  groundHeight: 43.453,
  groundSamplePoints: [[6.096,-1.772],[5.782,-2.852],[6.411,-0.692],[7.104,-2.065]],
  groundNapM: 0.463,
  parts: [
  {
    vertices: [
      [-4.176,3.537,-0.55],
      [5.431,0.751,-0.55],
      [4.172,-3.569,-0.55],
      [-5.428,-0.786,-0.55],
      [5.431,0.751,12.351],
      [-4.176,3.537,12.321],
      [4.172,-3.569,12.383],
      [-5.428,-0.786,12.353],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.171,-3.555],[5.429,0.766]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.9,0.72],[4.09,5.94,0.65],[6.95,8.81,0.65],[9.82,11.68,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.32,
    sill: false,
    ledge: 3.42,
  },
];

await canalBuilding(survey, facades, {
  slug: "lamonggracht-12-amsterdam",
  name: "Lamonggracht 12",
  description: "De gevel aan de waterzijde is circa 4,5 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_08-26-12_02521/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
