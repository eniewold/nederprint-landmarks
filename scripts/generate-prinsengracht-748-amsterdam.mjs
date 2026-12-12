// Prinsengracht 748 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180121",
  origin: [121527.94,486054.9],
  groundHeight: 44.25,
  groundSamplePoints: [[0.878,5.81],[-0.483,6.101],[2.238,5.518],[1.097,6.836]],
  groundNapM: 1.26,
  parts: [
  {
    vertices: [
      [-2.126,5.086,-0.55],
      [3.315,3.921,-0.55],
      [3.571,-3.884,-0.55],
      [-4.254,-4.15,-0.55],
      [1.766,4.252,-0.55],
      [3.352,2.817,-0.55],
      [3.315,3.921,11.812],
      [1.766,4.252,12.122],
      [1.766,4.252,14.082],
      [2.045,3.226,14.081],
      [3.571,-3.884,14.073],
      [3.352,2.817,14.089],
      [-2.126,5.086,14.059],
      [-4.254,-4.15,14.022],
    ],
    faces: [
      [4,1,5],
      [5,2,3],
      [3,0,4],
      [4,5,3],
      [4,7,6],
      [6,1,4],
      [8,9,7],
      [5,11,10],
      [10,2,5],
      [13,0,3],
      [0,13,12],
      [13,3,2],
      [2,10,13],
      [1,6,5],
      [11,5,6],
      [0,12,7],
      [7,4,0],
      [8,7,12],
      [7,9,11],
      [11,6,7],
      [10,11,9],
      [12,13,9],
      [9,8,12],
      [10,9,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.316,3.907],[-2.126,5.072]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.11,0.72],[4.3,6.37,0.65],[7.38,9.44,0.65],[10.45,12.52,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.16,
    sill: false,
    ledge: 3.63,
  },
  {
    line: [[3.571,-3.897],[3.316,3.907]],
    margin: 0.62,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,2.64,0.65],[3.83,5.47,0.65],[6.48,8.11,0.65],[9.12,10.75,0.65],[11.76,13.39,0.65]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-748-amsterdam",
  name: "Prinsengracht 748",
  description: "De gevel aan de waterzijde is circa 5,57 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_01337/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
