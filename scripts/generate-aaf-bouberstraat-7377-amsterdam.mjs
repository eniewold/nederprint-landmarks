// Aaf Bouberstraat 73–77 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012104056",
  origin: [116324.63,485537.02],
  groundHeight: 42.59,
  groundSamplePoints: [[-9.017,2.35]],
  groundNapM: -0.4,
  parts: [
  {
    vertices: [
      [-6.646,4.724,-0.55],
      [-6.464,4.727,-0.55],
      [-6.467,4.957,-0.55],
      [6.528,5.103,-0.55],
      [6.642,-5.215,-0.55],
      [1.942,-5.267,-0.55],
      [1.933,-4.367,-0.55],
      [-1.868,-4.409,-0.55],
      [-1.858,-5.31,-0.55],
      [-6.519,-5.365,-0.55],
      [6.642,-5.215,5.345],
      [6.528,5.103,5.316],
      [-6.519,-5.365,5.387],
      [-1.858,-5.31,5.372],
      [-1.868,-4.409,5.37],
      [-6.467,4.957,5.359],
      [1.933,-4.367,5.357],
      [1.942,-5.267,5.36],
      [-6.646,4.724,5.36],
      [-6.464,4.727,5.359],
    ],
    faces: [
      [1,2,3],
      [6,4,5],
      [7,8,9],
      [9,0,1],
      [4,6,3],
      [7,9,1],
      [1,3,6],
      [6,7,1],
      [3,11,4],
      [10,4,11],
      [13,9,8],
      [9,13,12],
      [7,14,8],
      [13,8,14],
      [2,15,11],
      [11,3,2],
      [16,7,6],
      [7,16,14],
      [16,6,5],
      [5,17,16],
      [10,5,4],
      [5,10,17],
      [18,0,9],
      [9,12,18],
      [15,2,1],
      [1,19,15],
      [0,18,19],
      [19,1,0],
      [11,15,19],
      [17,10,16],
      [12,13,14],
      [19,18,12],
      [11,16,10],
      [19,12,14],
      [16,11,19],
      [19,14,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.649,4.96],[-6.52,-5.36]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.39,0.72],[3.58,4.68,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 5.32,
    sill: false,
    ledge: 2.91,
  },
];

await canalBuilding(survey, facades, {
  slug: "aaf-bouberstraat-7377-amsterdam",
  name: "Aaf Bouberstraat 73–77",
  description: "De gevel aan de waterzijde is circa 10,32 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-02_11-44-00_00225/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
