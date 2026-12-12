// Pand bij Oudezijds Achterburgwal (179786) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179786",
  origin: [121513.42,486978.96],
  groundHeight: 43.596,
  groundSamplePoints: [[-6.269,3.362],[-6.729,2.592],[-5.809,4.132],[-7.17,3.901]],
  groundNapM: 0.606,
  parts: [
  {
    vertices: [
      [5.958,-0.99,-0.55],
      [4.056,-4.266,-0.55],
      [-6.033,1.12,-0.55],
      [-4.194,4.199,-0.55],
      [-4.335,0.213,-0.55],
      [-2.57,3.369,-0.55],
      [5.1,-2.467,-0.55],
      [-6.033,1.12,15.57],
      [-4.335,0.213,13.504],
      [-4.335,0.213,15.519],
      [-3.432,1.827,16.084],
      [-3.432,1.827,15.535],
      [-3.626,1.481,15.531],
      [4.056,-4.266,13.196],
      [-2.57,3.369,13.549],
      [-2.57,3.369,15.549],
      [-3.246,2.16,15.538],
      [-4.194,4.199,15.597],
      [5.1,-2.467,16.095],
      [5.958,-0.99,13.646],
    ],
    faces: [
      [4,2,3],
      [6,5,0],
      [6,1,4],
      [5,4,3],
      [5,6,4],
      [8,2,4],
      [8,9,7],
      [2,8,7],
      [10,11,12],
      [8,12,9],
      [13,4,1],
      [4,13,8],
      [15,16,14],
      [11,10,16],
      [3,17,14],
      [14,5,3],
      [15,14,17],
      [7,3,2],
      [3,7,17],
      [6,18,13],
      [13,1,6],
      [0,19,6],
      [18,6,19],
      [5,14,0],
      [19,0,14],
      [16,15,17],
      [12,11,7],
      [7,9,12],
      [16,17,11],
      [7,11,17],
      [13,18,10],
      [13,12,8],
      [12,13,10],
      [10,18,16],
      [19,14,18],
      [16,18,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.19,4.21],[-6.03,1.13]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.37,0.72],[4.45,6.39,0.58],[7.29,9.22,0.58],[10.12,12.05,0.58],[12.95,14.89,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 15.53,
    sill: true,
    ledge: 3.89,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-oudezijds-achterburgwal-179786-amsterdam",
  name: "Pand bij Oudezijds Achterburgwal (179786)",
  description: "De gevel aan de waterzijde is circa 3,59 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_01369/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
