// Admiralengracht 222 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012074561",
  origin: [118858.27,487376.3],
  groundHeight: 43.527,
  groundSamplePoints: [[-6.664,-1.198],[-6.387,-2.739],[-6.941,0.342],[-7.697,-1.384]],
  groundNapM: 0.537,
  parts: [
  {
    vertices: [
      [5.898,-2.126,-0.55],
      [-4.781,-4.047,-0.55],
      [-5.889,2.115,-0.55],
      [4.79,4.034,-0.55],
      [2.45,-2.747,-0.55],
      [0.174,-3.156,-0.55],
      [-2.077,-3.56,-0.55],
      [-3.19,2.6,-0.55],
      [-0.94,3.004,-0.55],
      [1.604,3.462,-0.55],
      [-4.781,-4.047,14.174],
      [-2.077,-3.56,17.36],
      [5.898,-2.126,12.418],
      [4.79,4.034,12.641],
      [-5.889,2.115,14.175],
      [1.604,3.462,12.693],
      [-3.19,2.6,17.354],
      [0.174,-3.156,14.789],
      [1.604,3.462,14.627],
      [-0.94,3.004,14.784],
      [2.45,-2.747,14.649],
      [2.45,-2.747,12.474],
    ],
    faces: [
      [8,4,5],
      [7,1,2],
      [6,8,5],
      [0,9,3],
      [9,0,4],
      [1,7,6],
      [4,8,9],
      [8,6,7],
      [10,1,6],
      [6,11,10],
      [3,13,12],
      [12,0,3],
      [10,2,1],
      [2,10,14],
      [9,15,13],
      [13,3,9],
      [2,14,7],
      [16,7,14],
      [17,6,5],
      [6,17,11],
      [8,19,15],
      [15,9,8],
      [18,15,19],
      [7,16,19],
      [19,8,7],
      [15,18,20],
      [20,21,15],
      [12,4,0],
      [4,12,21],
      [21,5,4],
      [21,20,17],
      [5,21,17],
      [11,14,10],
      [14,11,16],
      [11,17,16],
      [19,16,17],
      [13,15,12],
      [21,12,15],
      [18,19,20],
      [17,20,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.889,2.121],[-4.781,-4.04]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.79,0.72],[3.98,5.75,0.65],[6.76,8.54,0.65],[9.55,11.32,0.65],[12.33,14.11,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.75,
    sill: false,
    ledge: 3.31,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-222-amsterdam",
  name: "Admiralengracht 222",
  description: "De gevel aan de waterzijde is circa 6,26 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_09_12_44_00228/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
