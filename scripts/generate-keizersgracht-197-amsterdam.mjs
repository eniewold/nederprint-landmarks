// Keizersgracht 197 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172351",
  origin: [120828.83,487431.75],
  groundHeight: 44.271,
  groundSamplePoints: [[-4.587,0.284],[-4.422,3.007],[-4.752,-2.438],[-5.635,0.348]],
  groundNapM: 1.281,
  parts: [
  {
    vertices: [
      [2.885,-5.648,-0.55],
      [-3.569,-5.233,-0.55],
      [-2.907,5.656,-0.55],
      [3.583,5.24,-0.55],
      [-3.569,-5.233,15.136],
      [2.885,-5.648,14.721],
      [3.583,5.24,14.819],
      [-2.907,5.656,15.237],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.909,5.647],[-3.57,-5.242]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,4.16,0.72],[5.24,7.71,0.58],[8.61,11.09,0.58],[11.99,14.46,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 15.1,
    sill: true,
    ledge: 4.68,
  },
];

await canalBuilding(survey, facades, {
  slug: "keizersgracht-197-amsterdam",
  name: "Keizersgracht 197",
  description: "De gevel aan de waterzijde is circa 10,91 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_00985/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
