// Nicolaas Witsenkade 44 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178261",
  origin: [121664.62,485706.56],
  groundHeight: 43.993,
  groundSamplePoints: [[-0.284,-6.768],[-1.601,-6.684],[1.033,-6.851],[-0.351,-7.816]],
  groundNapM: 1.003,
  parts: [
  {
    vertices: [
      [2.436,-5.6,-0.55],
      [-2.832,-5.264,-0.55],
      [-2.395,5.602,-0.55],
      [2.781,5.282,-0.55],
      [2.488,-3.981,-0.55],
      [-2.612,0.217,-0.55],
      [2.698,2.681,-0.55],
      [-2.612,0.217,17.048],
      [-2.832,-5.264,11.711],
      [2.781,5.282,11.228],
      [-2.395,5.602,11.195],
      [2.698,2.681,14.053],
      [2.698,2.681,13.029],
      [2.436,-5.6,11.599],
      [0.348,1.02,15.997],
      [2.488,-3.981,12.757],
      [2.488,-3.981,13.174],
      [2.259,-4.101,13.049],
      [-0.492,0.112,17.032],
    ],
    faces: [
      [4,0,1],
      [6,5,2],
      [2,3,6],
      [5,4,1],
      [4,5,6],
      [8,5,1],
      [5,8,7],
      [2,10,3],
      [9,3,10],
      [3,9,6],
      [12,6,9],
      [11,12,9],
      [13,1,0],
      [1,13,8],
      [10,2,5],
      [5,7,10],
      [12,11,14],
      [6,12,15],
      [15,4,6],
      [15,17,16],
      [15,16,13],
      [0,4,13],
      [15,13,4],
      [7,18,14],
      [9,10,11],
      [14,11,10],
      [7,14,10],
      [13,16,17],
      [7,8,18],
      [17,18,8],
      [13,17,8],
      [12,14,15],
      [17,15,14],
      [18,17,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.833,-5.253],[2.436,-5.588]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.25,0.72],[4.33,6.11,0.58],[7.01,8.79,0.58],[9.69,11.47,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 12.11,
    sill: true,
    ledge: 3.77,
  },
];

await canalBuilding(survey, facades, {
  slug: "nicolaas-witsenkade-44-amsterdam",
  name: "Nicolaas Witsenkade 44",
  description: "De gevel aan de waterzijde is circa 5,28 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_01130/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
