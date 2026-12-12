// Lindengracht 5 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177423",
  origin: [120984.62,488182.8],
  groundHeight: 43.652,
  groundSamplePoints: [[-2.216,9.196],[-1.298,9.406],[-3.135,8.986],[-2.45,10.22]],
  groundNapM: 0.662,
  parts: [
  {
    vertices: [
      [-3.753,7.47,-0.55],
      [-0.079,8.311,-0.55],
      [3.644,-6.78,-0.55],
      [0.282,-8.897,-0.55],
      [1.801,0.693,-0.55],
      [2.739,-3.111,-0.55],
      [-0.363,-2.503,7.626],
      [-0.363,-2.503,4.051],
      [1.801,0.693,4.127],
      [1.801,0.693,7.58],
      [2.739,-3.111,4.036],
      [-0.079,8.311,7.38],
      [-3.753,7.47,7.352],
      [0.282,-8.897,7.781],
      [3.644,-6.78,7.776],
      [0.864,-3.547,7.666],
      [0.864,-3.547,4.026],
      [2.739,-3.111,7.68],
    ],
    faces: [
      [0,1,4],
      [5,2,3],
      [3,0,4],
      [4,5,3],
      [8,9,6],
      [6,7,8],
      [4,8,10],
      [10,5,4],
      [0,12,1],
      [11,1,12],
      [1,11,8],
      [8,4,1],
      [9,8,11],
      [12,0,3],
      [3,13,12],
      [14,3,2],
      [3,14,13],
      [7,6,16],
      [15,16,6],
      [16,15,10],
      [17,10,15],
      [10,17,14],
      [2,5,10],
      [10,14,2],
      [8,7,10],
      [16,10,7],
      [9,11,12],
      [14,17,15],
      [6,9,12],
      [14,15,13],
      [6,12,13],
      [6,13,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.078,8.3],[-3.753,7.46]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.94,0.72],[5.02,6.69,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 7.33,
    sill: true,
    ledge: 4.46,
  },
];

await canalBuilding(survey, facades, {
  slug: "lindengracht-5-amsterdam",
  name: "Lindengracht 5",
  description: "De gevel aan de waterzijde is circa 3,77 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_01580/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
