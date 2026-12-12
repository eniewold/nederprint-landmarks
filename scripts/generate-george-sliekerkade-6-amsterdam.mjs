// George Sliekerkade 6 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012126142",
  origin: [128725.69,485030.72],
  groundHeight: 44.591,
  groundSamplePoints: [[-4.857,4.265],[-5.699,3.307],[-4.016,5.223],[-5.646,4.958]],
  groundNapM: 1.601,
  parts: [
  {
    vertices: [
      [-5.527,1.455,-0.55],
      [-2.16,5.285,-0.55],
      [5.519,-1.463,-0.55],
      [2.157,-5.297,-0.55],
      [-2.16,5.285,6.33],
      [-5.527,1.455,6.346],
      [5.519,-1.463,6.194],
      [2.157,-5.297,6.21],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,1,0],
      [0,5,4],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [2,6,3],
      [7,3,6],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.16,5.289],[-5.527,1.458]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.87,0.72],[4.06,5.65,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.29,
    sill: false,
    ledge: 3.39,
  },
];

await canalBuilding(survey, facades, {
  slug: "george-sliekerkade-6-amsterdam",
  name: "George Sliekerkade 6",
  description: "De gevel aan de waterzijde is circa 5,1 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_13-46-33_00032/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
