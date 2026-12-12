// Mauritskade 101 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012156143",
  origin: [123533.55,486432.07],
  groundHeight: 43.555,
  groundSamplePoints: [[-4.301,5.447],[-3.105,6.365],[-5.497,4.529],[-4.94,6.28]],
  groundNapM: 0.565,
  parts: [
  {
    vertices: [
      [6.327,-3.452,-0.55],
      [0.271,-5.466,-0.55],
      [-5.875,2.538,-0.55],
      [-1.091,6.211,-0.55],
      [-3.452,4.398,-0.55],
      [3.2,-4.492,-0.55],
      [-1.091,6.211,12.091],
      [-3.452,4.398,14.963],
      [-5.875,2.538,12.118],
      [0.271,-5.466,12.242],
      [6.327,-3.452,11.955],
      [3.2,-4.492,14.971],
    ],
    faces: [
      [1,2,4],
      [5,3,0],
      [4,5,1],
      [5,4,3],
      [4,7,6],
      [6,3,4],
      [8,2,1],
      [1,9,8],
      [2,8,4],
      [7,4,8],
      [3,6,10],
      [10,0,3],
      [10,5,0],
      [5,10,11],
      [9,1,5],
      [5,11,9],
      [6,7,11],
      [11,10,6],
      [7,8,9],
      [9,11,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.087,6.212],[-5.871,2.54]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.39,0.72],[4.47,6.36,0.58],[7.26,9.15,0.58],[10.05,11.93,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 12.57,
    sill: true,
    ledge: 3.91,
    top: {"center":3.02,"width":4.95,"peak":14.96,"eave":12.42,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "mauritskade-101-amsterdam",
  name: "Mauritskade 101",
  description: "De gevel aan de waterzijde is circa 6,03 m breed met tuitgevel. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-26_12-26-58_00750/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
