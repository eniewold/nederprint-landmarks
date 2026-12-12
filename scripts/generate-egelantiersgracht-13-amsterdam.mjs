// Egelantiersgracht 13 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174775",
  origin: [120712.52,487720.42],
  groundHeight: 43.264,
  groundSamplePoints: [[-2.27,6.667],[-1.064,7.1],[-3.476,6.234],[-2.625,7.655]],
  groundNapM: 0.274,
  parts: [
  {
    vertices: [
      [-4.223,4.538,-0.55],
      [0.599,6.271,-0.55],
      [4.234,-4.568,-0.55],
      [-0.623,-6.196,-0.55],
      [0.607,-5.784,-0.55],
      [-2.995,4.979,-0.55],
      [-1.91,5.369,-0.55],
      [3.977,-3.802,-0.55],
      [-1.91,5.369,13.787],
      [-2.995,4.979,13.366],
      [0.599,6.271,13.104],
      [-4.223,4.538,11.803],
      [-0.623,-6.196,11.679],
      [3.977,-3.802,13.093],
      [4.234,-4.568,11.909],
      [0.607,-5.784,11.935],
      [0.607,-5.784,13.231],
      [0.323,-4.938,13.242],
      [1.478,-4.191,13.732],
    ],
    faces: [
      [0,4,3],
      [4,0,5],
      [6,1,7],
      [4,7,2],
      [4,6,7],
      [6,4,5],
      [5,9,6],
      [8,6,9],
      [6,8,10],
      [10,1,6],
      [12,0,3],
      [0,12,11],
      [1,10,13],
      [13,7,1],
      [7,13,14],
      [14,2,7],
      [0,11,5],
      [9,5,11],
      [12,3,4],
      [15,16,12],
      [12,4,15],
      [15,17,16],
      [14,4,2],
      [4,14,15],
      [8,18,10],
      [13,10,18],
      [17,9,11],
      [17,12,16],
      [12,17,11],
      [15,14,13],
      [15,18,17],
      [18,15,13],
      [18,8,9],
      [9,17,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.598,6.263],[-4.225,4.53]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.53,0.72],[4.61,6.59,0.58],[7.49,9.47,0.58],[10.37,12.35,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 12.99,
    sill: true,
    ledge: 4.05,
  },
];

await canalBuilding(survey, facades, {
  slug: "egelantiersgracht-13-amsterdam",
  name: "Egelantiersgracht 13",
  description: "De gevel aan de waterzijde is circa 5,12 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_01208/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
