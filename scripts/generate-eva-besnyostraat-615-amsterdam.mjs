// Eva Besnyöstraat 615 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012252089",
  origin: [129358.42,484583.64],
  groundHeight: 46.211,
  groundSamplePoints: [[-4.992,-2.204],[-5.686,-2.992]],
  groundNapM: 3.221,
  parts: [
  {
    vertices: [
      [-5.805,0.312,-0.55],
      [-1.124,5.649,-0.55],
      [5.919,-0.529,-0.55],
      [4.505,-2.139,-0.55],
      [4.296,-1.956,-0.55],
      [1.018,-5.695,-0.55],
      [0.638,-5.36,-0.55],
      [0.754,-5.222,-0.55],
      [-1.084,-3.605,-0.55],
      [-1.201,-3.742,-0.55],
      [-1.124,5.649,9.17],
      [-5.805,0.312,9.018],
      [-1.201,-3.742,8.824],
      [-1.084,-3.605,8.827],
      [0.754,-5.222,8.75],
      [0.638,-5.36,8.746],
      [1.018,-5.695,8.73],
      [5.919,-0.529,8.873],
      [4.505,-2.139,8.827],
      [4.296,-1.956,8.836],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [7,5,6],
      [8,9,0],
      [8,1,4],
      [5,7,4],
      [1,8,0],
      [4,7,8],
      [11,1,0],
      [1,11,10],
      [12,0,9],
      [0,12,11],
      [8,13,12],
      [12,9,8],
      [14,8,7],
      [8,14,13],
      [15,7,6],
      [7,15,14],
      [16,6,5],
      [6,16,15],
      [1,10,17],
      [17,2,1],
      [2,17,18],
      [18,3,2],
      [4,19,16],
      [16,5,4],
      [18,4,3],
      [4,18,19],
      [15,16,14],
      [11,12,13],
      [17,10,19],
      [19,18,17],
      [19,14,16],
      [11,13,10],
      [13,14,19],
      [13,19,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.124,5.649],[-5.806,0.311]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.78,0.72],[3.97,5.66,0.65],[6.67,8.35,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.99,
    sill: false,
    ledge: 3.3,
  },
];

await canalBuilding(survey, facades, {
  slug: "eva-besnyostraat-615-amsterdam",
  name: "Eva Besnyöstraat 615",
  description: "De gevel aan de waterzijde is circa 7,1 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_02844/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
