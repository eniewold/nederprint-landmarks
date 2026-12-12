// Prinsengracht 85–105 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177254",
  origin: [120970.15,487978.68],
  groundHeight: 43.593,
  groundSamplePoints: [[-19.921,11.109],[-19.219,12.351],[-20.623,9.866],[-20.835,11.625]],
  groundNapM: 0.603,
  parts: [
  {
    vertices: [
      [20.153,-7.947,-0.55],
      [17.35,-12.927,-0.55],
      [-20.15,7.971,-0.55],
      [-17.342,12.943,-0.55],
      [18.734,-10.469,-0.55],
      [-19.905,8.405,-0.55],
      [-17.475,12.706,-0.55],
      [-17.342,12.943,8.417],
      [-17.475,12.706,8.779],
      [-20.15,7.971,8.582],
      [17.35,-12.927,8.574],
      [-19.905,8.405,8.803],
      [20.153,-7.947,8.604],
      [-19.905,8.405,9.272],
      [-18.365,8.56,10.495],
      [18.734,-10.469,12.475],
      [-16.456,9.062,12.386],
    ],
    faces: [
      [5,4,1],
      [1,2,5],
      [6,3,0],
      [6,4,5],
      [4,6,0],
      [7,3,6],
      [6,8,7],
      [10,2,1],
      [2,10,9],
      [8,6,5],
      [5,11,8],
      [3,7,0],
      [12,0,7],
      [13,14,11],
      [9,5,2],
      [11,9,13],
      [5,9,11],
      [4,15,10],
      [10,1,4],
      [0,12,4],
      [15,4,12],
      [8,14,16],
      [14,8,11],
      [10,16,14],
      [14,13,9],
      [16,10,15],
      [10,14,9],
      [8,16,7],
      [12,7,15],
      [15,7,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-17.341,12.93],[-20.15,7.959]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.28,0.72],[4.36,6.03,0.58],[6.93,8.6,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 9.24,
    sill: true,
    ledge: 3.8,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-85105-amsterdam",
  name: "Prinsengracht 85–105",
  description: "De gevel aan de waterzijde is circa 5,71 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_02016/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
