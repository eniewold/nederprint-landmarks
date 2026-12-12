// Stettineiland 40 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012247663",
  origin: [120404.44,489662.82],
  groundHeight: 42.935,
  groundSamplePoints: [[3.229,2.691],[4.035,3.365]],
  groundNapM: -0.055,
  parts: [
  {
    vertices: [
      [6.01,-2.738,-0.55],
      [1.63,-6.392,-0.55],
      [-6.018,2.756,-0.55],
      [-1.625,6.394,-0.55],
      [-0.128,4.604,-0.55],
      [-4.339,0.749,-0.55],
      [3.111,0.73,-0.55],
      [-1.271,-2.921,-0.55],
      [-0.128,4.604,10.03],
      [-0.128,4.604,7.906],
      [-4.339,0.749,7.657],
      [-4.339,0.749,10.264],
      [3.111,0.73,14.536],
      [-1.271,-2.921,14.533],
      [-6.018,2.756,7.86],
      [-1.625,6.394,8.086],
      [-1.271,-2.921,14.616],
      [1.63,-6.392,10.482],
      [6.01,-2.738,10.487],
      [3.111,0.73,14.619],
    ],
    faces: [
      [7,6,1],
      [6,0,1],
      [4,2,3],
      [5,6,7],
      [2,4,5],
      [6,5,4],
      [10,11,9],
      [8,9,11],
      [9,8,12],
      [6,4,9],
      [9,12,6],
      [10,5,7],
      [10,13,11],
      [13,10,7],
      [10,2,5],
      [2,10,14],
      [2,14,3],
      [15,3,14],
      [3,15,9],
      [9,4,3],
      [17,7,1],
      [13,17,16],
      [7,17,13],
      [17,1,0],
      [0,18,17],
      [12,19,18],
      [0,6,18],
      [12,18,6],
      [13,16,12],
      [19,12,16],
      [14,10,9],
      [9,15,14],
      [17,18,19],
      [19,16,17],
      [8,11,12],
      [13,12,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.631,-6.395],[6.011,-2.741]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.52,3.42,0.72],[4.34,6.67,0.65],[7.68,10.0,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.92,
    sill: false,
    ledge: 3.95,
  },
];

await canalBuilding(survey, facades, {
  slug: "stettineiland-40-amsterdam",
  name: "Stettineiland 40",
  description: "De gevel aan de waterzijde is circa 5,7 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2017/12/28/TMX7316010203-000529/pano_0000_000903/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
