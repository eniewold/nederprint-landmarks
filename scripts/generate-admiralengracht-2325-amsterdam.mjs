// Admiralengracht 23–25 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012130860",
  origin: [118917.65,486543.78],
  groundHeight: 43.527,
  groundSamplePoints: [[5.904,0.629],[6.298,-3.283],[5.509,4.54],[6.948,0.734]],
  groundNapM: 0.537,
  parts: [
  {
    vertices: [
      [-2.953,-4.747,-0.55],
      [-4.968,-4.952,-0.55],
      [-5.799,3.241,-0.55],
      [-3.778,3.444,-0.55],
      [-4.196,7.491,-0.55],
      [3.772,8.307,-0.55],
      [5.351,-7.34,-0.55],
      [-2.614,-8.107,-0.55],
      [-3.778,3.444,14.391],
      [-5.799,3.241,14.37],
      [-4.196,7.491,14.387],
      [3.772,8.307,14.469],
      [5.351,-7.34,14.485],
      [-4.968,-4.952,14.379],
      [-2.953,-4.747,14.399],
      [-2.614,-8.107,14.403],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [0,6,7],
      [0,2,3],
      [6,3,5],
      [6,0,3],
      [2,9,3],
      [8,3,9],
      [10,4,3],
      [3,8,10],
      [4,10,5],
      [11,5,10],
      [5,11,6],
      [12,6,11],
      [13,1,0],
      [0,14,13],
      [9,2,1],
      [1,13,9],
      [15,7,6],
      [6,12,15],
      [14,0,7],
      [7,15,14],
      [9,13,14],
      [11,10,8],
      [15,12,14],
      [8,9,14],
      [11,8,12],
      [8,14,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.35,-7.33],[3.771,8.316]],
    margin: 0.24,
    bays: 7,
    entrance: 3,
    storeys: [[0.53,2.72,0.72],[3.91,5.62,0.65],[6.63,8.35,0.65],[9.36,11.07,0.65],[12.08,13.79,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.43,
    sill: false,
    ledge: 3.24,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-2325-amsterdam",
  name: "Admiralengracht 23–25",
  description: "De gevel aan de waterzijde is circa 15,73 m breed met een uitstekende daklijst. Het model heeft 7 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_10_36_44_00736/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
