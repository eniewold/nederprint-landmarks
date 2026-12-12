// Korte Amstelstraat 18–26 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182132",
  origin: [122143.05,486086.32],
  groundHeight: 43.648,
  groundSamplePoints: [[-2.443,8.125],[-3.675,7.747],[-1.211,8.502],[-2.751,9.129]],
  groundNapM: 0.658,
  parts: [
  {
    vertices: [
      [-4.513,6.082,-0.55],
      [0.414,7.593,-0.55],
      [4.58,-5.949,-0.55],
      [-0.551,-7.531,-0.55],
      [0.414,7.593,16.463],
      [-4.513,6.082,16.479],
      [4.58,-5.949,16.588],
      [-0.551,-7.531,16.604],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.416,7.589],[-4.511,6.079]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.64,3.24,0.72],[4.03,6.14,0.65],[7.15,9.27,0.65],[10.28,12.39,0.65],[13.4,15.51,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.43,
    sill: false,
    ledge: 3.64,
  },
];

await canalBuilding(survey, facades, {
  slug: "korte-amstelstraat-1826-amsterdam",
  name: "Korte Amstelstraat 18–26",
  description: "De gevel aan de waterzijde is circa 5,15 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_00304/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
