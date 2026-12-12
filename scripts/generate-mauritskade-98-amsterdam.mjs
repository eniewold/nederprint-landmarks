// Mauritskade 98 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012152395",
  origin: [123461.8,486364.65],
  groundHeight: 43.506,
  groundSamplePoints: [[-4.684,4.817],[-6.484,3.07],[-2.883,6.565],[-5.415,5.571]],
  groundNapM: 0.516,
  parts: [
  {
    vertices: [
      [7.342,-0.358,-0.55],
      [0.146,-7.354,-0.55],
      [-7.348,0.353,-0.55],
      [-0.145,7.343,-0.55],
      [-3.567,4.022,-0.55],
      [3.999,-3.608,-0.55],
      [-0.145,7.343,10.734],
      [-3.567,4.022,12.112],
      [0.146,-7.354,10.784],
      [3.999,-3.608,12.12],
      [7.342,-0.358,10.772],
      [-7.348,0.353,10.803],
    ],
    faces: [
      [5,3,0],
      [4,1,2],
      [3,5,4],
      [1,4,5],
      [4,7,6],
      [6,3,4],
      [8,1,5],
      [5,9,8],
      [3,6,0],
      [10,0,6],
      [8,2,1],
      [2,8,11],
      [2,11,4],
      [7,4,11],
      [10,5,0],
      [5,10,9],
      [8,9,7],
      [7,11,8],
      [6,7,9],
      [9,10,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.142,7.343],[-7.345,0.354]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,4.03,0.72],[5.11,7.3,0.58],[8.2,10.39,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 11.03,
    sill: true,
    ledge: 4.55,
  },
];

await canalBuilding(survey, facades, {
  slug: "mauritskade-98-amsterdam",
  name: "Mauritskade 98",
  description: "De gevel aan de waterzijde is circa 10,04 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-26_12-26-58_00730/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
