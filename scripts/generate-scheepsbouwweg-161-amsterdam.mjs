// Scheepsbouwweg 161 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012249177",
  origin: [121821.05,491152.79],
  groundHeight: 44.232,
  groundSamplePoints: [[7.512,-2.087],[7.812,-1.005],[7.213,-3.169],[6.5,-1.807]],
  groundNapM: 1.242,
  parts: [
  {
    vertices: [
      [4.6,-3.595,-0.55],
      [-5.807,-0.71,-0.55],
      [-4.604,3.622,-0.55],
      [5.799,0.733,-0.55],
      [-3.837,-1.256,-0.55],
      [-2.4,3.01,-0.55],
      [-2.4,3.01,3.538],
      [-4.604,3.622,3.568],
      [5.799,0.733,6.971],
      [-2.4,3.01,6.923],
      [-5.807,-0.71,3.565],
      [-3.837,-1.256,3.539],
      [4.6,-3.595,6.933],
      [-3.837,-1.256,6.884],
    ],
    faces: [
      [4,1,2],
      [0,5,3],
      [5,0,4],
      [5,4,2],
      [2,7,6],
      [6,5,2],
      [6,9,8],
      [3,5,6],
      [6,8,3],
      [10,2,1],
      [2,10,7],
      [11,1,4],
      [1,11,10],
      [3,8,12],
      [12,0,3],
      [11,4,0],
      [11,12,13],
      [12,11,0],
      [13,6,11],
      [6,13,9],
      [7,10,11],
      [11,6,7],
      [12,8,9],
      [9,13,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.6,-3.611],[5.799,0.718]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.17,0.72],[4.36,6.26,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.9,
    sill: false,
    ledge: 3.69,
  },
];

await canalBuilding(survey, facades, {
  slug: "scheepsbouwweg-161-amsterdam",
  name: "Scheepsbouwweg 161",
  description: "De gevel aan de waterzijde is circa 4,49 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-10-03_11-26-22_00389/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
