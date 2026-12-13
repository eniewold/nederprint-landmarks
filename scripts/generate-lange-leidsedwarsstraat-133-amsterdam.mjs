// Lange Leidsedwarsstraat 133 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172826",
  origin: [120907.79,486204.35],
  groundHeight: 43.982,
  groundSamplePoints: [[-5.068,-4.41],[-5.881,-3.478],[-4.254,-5.342],[-5.859,-5.1]],
  groundNapM: 0.992,
  parts: [
  {
    vertices: [
      [-2.424,-5.391,-0.55],
      [-5.677,-1.665,-0.55],
      [1.073,4.591,-0.55],
      [2.853,2.67,-0.55],
      [4.849,4.519,-0.55],
      [6.43,2.813,-0.55],
      [4.09,0.645,-0.55],
      [2.094,3.488,-0.55],
      [4.849,4.519,12.294],
      [2.853,2.67,12.234],
      [6.43,2.813,12.216],
      [1.073,4.591,14.642],
      [-5.677,-1.665,14.409],
      [2.094,3.488,14.656],
      [2.094,3.488,12.271],
      [4.09,0.645,12.145],
      [-2.424,-5.391,14.454],
      [4.09,0.645,14.678],
    ],
    faces: [
      [3,4,5],
      [3,0,1],
      [1,2,7],
      [3,5,6],
      [3,1,7],
      [0,3,6],
      [3,9,4],
      [8,4,9],
      [4,8,10],
      [10,5,4],
      [1,12,2],
      [11,2,12],
      [2,11,14],
      [14,7,2],
      [13,14,11],
      [15,6,5],
      [5,10,15],
      [12,1,0],
      [0,16,12],
      [15,0,6],
      [15,17,16],
      [0,15,16],
      [14,13,17],
      [17,15,14],
      [7,14,9],
      [9,3,7],
      [12,16,17],
      [13,11,12],
      [12,17,13],
      [10,8,9],
      [9,14,15],
      [15,10,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.677,-1.658],[-2.424,-5.386]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.71,0.538],[3.9,5.61,0.538],[6.62,8.32,0.538],[9.33,11.04,0.538],[12.05,13.75,0.538]],
    depth: 0.41,
    arch: 0,
    crown: 14.39,
    sill: false,
    ledge: 3.23,
  },
];

await canalBuilding(survey, facades, {
  slug: "lange-leidsedwarsstraat-133-amsterdam",
  name: "Lange Leidsedwarsstraat 133 (Amsterdam)",
  description: "Lange Leidsedwarsstraat 133 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_01303/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004170?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
