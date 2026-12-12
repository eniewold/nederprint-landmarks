// Mauritskade 14 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012093442",
  origin: [122607.09,485941.32],
  groundHeight: 43.589,
  groundSamplePoints: [[-6.304,3.709],[-8.205,0.487],[-4.403,6.931],[-7.208,4.243]],
  groundNapM: 0.599,
  parts: [
  {
    vertices: [
      [8.989,3.431,-0.55],
      [1.316,-9.46,-0.55],
      [-8.076,-4.002,-0.55],
      [-8.051,-3.96,-0.55],
      [-8.891,-3.455,-0.55],
      [-7.523,-3.225,-0.55],
      [-8.521,-2.58,-0.55],
      [-8.399,-2.337,-0.55],
      [-8.322,-2.378,-0.55],
      [-1.342,9.467,-0.55],
      [1.316,-9.46,15.818],
      [8.989,3.431,15.814],
      [-1.342,9.467,15.622],
      [-8.322,-2.378,15.627],
      [-8.399,-2.337,15.626],
      [-8.521,-2.58,15.626],
      [-8.076,-4.002,15.644],
      [-8.051,-3.96,15.644],
      [-7.523,-3.225,15.645],
      [-8.891,-3.455,15.628],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [8,6,7],
      [5,9,0],
      [5,1,3],
      [6,8,5],
      [1,5,0],
      [9,5,8],
      [0,11,1],
      [10,1,11],
      [12,9,8],
      [8,13,12],
      [9,12,0],
      [11,0,12],
      [7,14,8],
      [13,8,14],
      [6,14,7],
      [14,6,15],
      [16,2,1],
      [1,10,16],
      [17,3,2],
      [2,16,17],
      [15,6,5],
      [5,18,15],
      [4,19,5],
      [18,5,19],
      [19,4,3],
      [3,17,19],
      [14,15,13],
      [11,12,18],
      [16,10,17],
      [18,19,17],
      [18,13,15],
      [17,10,18],
      [13,18,12],
      [11,18,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.339,9.467],[-8.944,-3.421]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.81,3.23,0.72],[4.42,6.37,0.65],[7.38,9.32,0.65],[10.33,12.28,0.65],[13.29,15.23,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.59,
    sill: false,
    ledge: 3.47,
  },
];

await canalBuilding(survey, facades, {
  slug: "mauritskade-14-amsterdam",
  name: "Mauritskade 14",
  description: "De gevel aan de waterzijde is circa 14,96 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-20_10-43-25_01952/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
