// Lijnbaansgracht 263 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172251",
  origin: [120835.21,486185.08],
  groundHeight: 43.663,
  groundSamplePoints: [[-4.367,-4.936],[-2.73,-6.241],[-6.004,-3.632],[-5.021,-5.757]],
  groundNapM: 0.673,
  parts: [
  {
    vertices: [
      [-0.252,-6.497,-0.55],
      [-6.801,-1.277,-0.55],
      [0.919,6.902,-0.55],
      [6.419,0.584,-0.55],
      [-6.801,-1.277,15.14],
      [-0.252,-6.497,15.135],
      [6.419,0.584,15.0],
      [0.919,6.902,14.985],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.8,-1.271],[-0.251,-6.49]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.85,0.72],[4.04,5.89,0.65],[6.9,8.74,0.65],[9.75,11.6,0.65],[12.61,14.45,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.09,
    sill: false,
    ledge: 3.37,
  },
];

await canalBuilding(survey, facades, {
  slug: "lijnbaansgracht-263-amsterdam",
  name: "Lijnbaansgracht 263",
  description: "De gevel aan de waterzijde is circa 8,37 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_01495/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
