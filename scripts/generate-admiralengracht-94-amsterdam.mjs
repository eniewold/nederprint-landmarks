// Admiralengracht 94 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012125013",
  origin: [118960.4,486803.26],
  groundHeight: 43.493,
  groundSamplePoints: [[-5.997,-1.088],[-6.302,0.602],[-5.692,-2.778],[-7.03,-1.274]],
  groundNapM: 0.503,
  parts: [
  {
    vertices: [
      [-5.279,2.521,-0.55],
      [4.053,4.211,-0.55],
      [5.279,-2.547,-0.55],
      [-4.059,-4.24,-0.55],
      [2.522,3.934,-0.55],
      [3.74,-2.827,-0.55],
      [4.053,4.211,12.517],
      [2.522,3.934,15.073],
      [5.279,-2.547,12.497],
      [-5.279,2.521,15.292],
      [-4.059,-4.24,15.284],
      [3.74,-2.827,15.065],
    ],
    faces: [
      [4,1,2],
      [0,5,3],
      [5,0,4],
      [5,4,2],
      [4,7,6],
      [6,1,4],
      [1,6,8],
      [8,2,1],
      [0,9,7],
      [7,4,0],
      [10,0,3],
      [0,10,9],
      [11,3,5],
      [3,11,10],
      [8,5,2],
      [5,8,11],
      [7,9,11],
      [10,11,9],
      [6,7,8],
      [11,8,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.278,2.532],[-4.059,-4.229]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.88,0.72],[4.07,5.95,0.65],[6.96,8.83,0.65],[9.84,11.71,0.65],[12.72,14.6,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.24,
    sill: false,
    ledge: 3.4,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-94-amsterdam",
  name: "Admiralengracht 94",
  description: "De gevel aan de waterzijde is circa 6,87 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_12-19-21_01193/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
