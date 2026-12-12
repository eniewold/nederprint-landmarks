// Da Costakade 15 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012152665",
  origin: [120021.06,487329.16],
  groundHeight: 43.892,
  groundSamplePoints: [[-6.725,2.347],[-5.638,3.605],[-7.812,1.089],[-7.519,3.034]],
  groundNapM: 0.902,
  parts: [
  {
    vertices: [
      [-7.876,-1.053,-0.55],
      [-3.53,3.977,-0.55],
      [-0.16,6.917,-0.55],
      [7.518,0.542,-0.55],
      [1.379,-6.788,-0.55],
      [6.048,1.762,-0.55],
      [-0.489,-5.63,-0.55],
      [1.379,-6.788,12.748],
      [7.518,0.542,13.304],
      [6.048,1.762,16.115],
      [-0.16,6.917,16.577],
      [-3.53,3.977,16.527],
      [-0.489,-5.63,15.931],
      [-7.876,-1.053,16.399],
    ],
    faces: [
      [1,2,5],
      [5,3,4],
      [6,0,1],
      [6,5,4],
      [5,6,1],
      [3,8,7],
      [7,4,3],
      [5,9,8],
      [8,3,5],
      [1,11,2],
      [10,2,11],
      [2,10,9],
      [9,5,2],
      [7,6,4],
      [6,7,12],
      [13,1,0],
      [1,13,11],
      [12,0,6],
      [0,12,13],
      [8,9,12],
      [12,7,8],
      [10,11,9],
      [12,9,11],
      [13,12,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.16,6.92],[-7.877,-1.051]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,3.11,0.72],[4.3,6.4,0.65],[7.41,9.51,0.65],[10.52,12.62,0.65],[13.63,15.74,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.38,
    sill: false,
    ledge: 3.63,
  },
];

await canalBuilding(survey, facades, {
  slug: "da-costakade-15-amsterdam",
  name: "Da Costakade 15",
  description: "De gevel aan de waterzijde is circa 11,09 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241211_0838_Track65_Sphere_00017/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
