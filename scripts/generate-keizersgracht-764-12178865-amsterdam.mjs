// Keizersgracht 764 · pand 178865 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178865",
  origin: [121696.04,486295.68],
  groundHeight: 44.493,
  groundSamplePoints: [[-1.125,3.864],[0.96,4.505],[-3.21,3.223],[-1.433,4.868]],
  groundNapM: 1.503,
  parts: [
  {
    vertices: [
      [-3.612,-3.588,-0.55],
      [-4.899,1.292,-0.55],
      [3.442,3.856,-0.55],
      [4.726,-1.649,-0.55],
      [3.702,2.742,-0.55],
      [-4.588,0.114,-0.55],
      [0.545,1.917,16.293],
      [0.545,1.917,15.603],
      [0.611,1.937,15.601],
      [0.611,1.937,16.294],
      [-3.612,-3.588,15.815],
      [4.726,-1.649,15.534],
      [-4.899,1.292,13.025],
      [-4.588,0.114,15.786],
      [-4.588,0.114,16.794],
      [3.702,2.742,16.823],
      [3.702,2.742,15.495],
      [3.442,3.856,13.292],
    ],
    faces: [
      [1,2,4],
      [5,3,0],
      [5,1,4],
      [3,5,4],
      [9,7,8],
      [7,9,6],
      [11,0,3],
      [0,11,10],
      [12,1,5],
      [13,14,12],
      [12,5,13],
      [6,13,7],
      [13,6,14],
      [13,5,0],
      [0,10,13],
      [2,17,4],
      [16,4,17],
      [15,16,17],
      [9,8,16],
      [16,15,9],
      [1,12,2],
      [17,2,12],
      [4,16,3],
      [11,3,16],
      [9,15,17],
      [12,14,6],
      [9,17,6],
      [12,6,17],
      [13,10,7],
      [8,7,11],
      [11,16,8],
      [10,11,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.442,3.855],[-4.899,1.292]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,2.77,0.72],[3.96,5.72,0.65],[6.73,8.49,0.65],[9.5,11.26,0.65],[12.27,14.04,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.68,
    sill: false,
    ledge: 3.29,
  },
];

await canalBuilding(survey, facades, {
  slug: "keizersgracht-764-12178865-amsterdam",
  name: "Keizersgracht 764 · pand 178865",
  description: "De gevel aan de waterzijde is circa 8,73 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_00871/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
