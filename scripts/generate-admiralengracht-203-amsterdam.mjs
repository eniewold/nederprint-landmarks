// Admiralengracht 203 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012063786",
  origin: [118842.7,487066.47],
  groundHeight: 43.485,
  groundSamplePoints: [[5.836,1.051],[6.151,-0.695],[5.52,2.798],[6.869,1.238]],
  groundNapM: 0.495,
  parts: [
  {
    vertices: [
      [5.138,-2.688,-0.55],
      [-3.881,-4.307,-0.55],
      [-5.135,2.682,-0.55],
      [3.876,4.298,-0.55],
      [-0.122,-3.633,-0.55],
      [-1.479,3.337,-0.55],
      [-1.479,3.337,12.276],
      [-5.135,2.682,12.333],
      [3.876,4.298,15.02],
      [-1.479,3.337,15.018],
      [-3.881,-4.307,12.276],
      [5.138,-2.688,15.011],
      [-0.122,-3.633,12.217],
      [-0.172,-1.876,15.011],
      [-0.172,-1.876,12.227],
      [-0.122,-3.633,15.009],
      [0.074,-1.696,12.224],
      [0.074,-1.696,15.011],
    ],
    faces: [
      [5,4,1],
      [1,2,5],
      [4,3,0],
      [3,4,5],
      [2,7,6],
      [6,5,2],
      [6,9,8],
      [3,5,6],
      [6,8,3],
      [10,2,1],
      [2,10,7],
      [3,8,11],
      [11,0,3],
      [12,1,4],
      [1,12,10],
      [15,14,12],
      [14,15,13],
      [17,6,16],
      [6,17,9],
      [12,4,0],
      [12,11,15],
      [11,12,0],
      [14,13,17],
      [17,16,14],
      [10,12,14],
      [6,7,14],
      [14,16,6],
      [10,14,7],
      [8,9,17],
      [15,11,17],
      [17,13,15],
      [8,17,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.138,-2.682],[3.876,4.304]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.83,0.72],[4.02,5.84,0.65],[6.85,8.67,0.65],[9.68,11.5,0.65],[12.51,14.33,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.97,
    sill: false,
    ledge: 3.35,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-203-amsterdam",
  name: "Admiralengracht 203",
  description: "De gevel aan de waterzijde is circa 7,1 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_10_36_44_00154/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
