// Hugo de Grootkade 11–13 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012237292",
  origin: [119903.32,487292.9],
  groundHeight: 44.627,
  groundSamplePoints: [[-2.397,7.349],[-5.351,6.386],[0.557,8.313],[-2.723,8.348]],
  groundNapM: 1.637,
  parts: [
  {
    vertices: [
      [7.89,-4.148,-0.55],
      [-3.928,-8.003,-0.55],
      [-7.886,4.135,-0.55],
      [3.93,7.99,-0.55],
      [7.368,-2.551,-0.55],
      [-4.448,-6.407,-0.55],
      [3.93,7.99,17.005],
      [-7.886,4.135,17.037],
      [7.368,-2.551,16.989],
      [-4.448,-6.407,17.021],
      [-3.928,-8.003,14.298],
      [7.89,-4.148,14.263],
    ],
    faces: [
      [2,3,4],
      [4,0,1],
      [5,2,4],
      [4,1,5],
      [2,7,6],
      [6,3,2],
      [3,6,8],
      [8,4,3],
      [9,2,5],
      [2,9,7],
      [10,5,1],
      [5,10,9],
      [11,1,0],
      [1,11,10],
      [4,8,11],
      [11,0,4],
      [6,7,8],
      [9,8,7],
      [10,8,9],
      [8,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.93,7.993],[-7.887,4.139]],
    margin: 0.24,
    bays: 6,
    entrance: 0,
    storeys: [[0.53,3.23,0.72],[4.42,6.64,0.65],[7.65,9.87,0.65],[10.88,13.1,0.65],[14.11,16.33,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.97,
    sill: false,
    ledge: 3.75,
  },
];

await canalBuilding(survey, facades, {
  slug: "hugo-de-grootkade-1113-amsterdam",
  name: "Hugo de Grootkade 11–13",
  description: "De gevel aan de waterzijde is circa 12,43 m breed met een uitstekende daklijst. Het model heeft 6 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241211_0838_Track39_Sphere_00044/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
