// Oostenburgerdwarsstraat 2 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181590",
  origin: [123395.21,486993.19],
  groundHeight: 44.76,
  groundSamplePoints: [[-4.139,4.025],[-3.044,5.153],[-5.234,2.897],[-4.892,4.757]],
  groundNapM: 1.77,
  parts: [
  {
    vertices: [
      [-5.36,0.84,-0.55],
      [-0.98,5.351,-0.55],
      [5.361,-0.83,-0.55],
      [0.98,-5.339,-0.55],
      [4.408,-1.81,-0.55],
      [-1.924,4.378,-0.55],
      [-1.924,4.378,5.628],
      [-5.36,0.84,5.614],
      [-0.98,5.351,2.96],
      [5.361,-0.83,2.934],
      [0.98,-5.339,5.609],
      [4.408,-1.81,5.624],
    ],
    faces: [
      [4,3,0],
      [5,1,2],
      [5,4,0],
      [4,5,2],
      [7,5,0],
      [5,7,6],
      [8,1,5],
      [5,6,8],
      [1,8,9],
      [9,2,1],
      [10,0,3],
      [0,10,7],
      [2,9,4],
      [11,4,9],
      [4,11,10],
      [10,3,4],
      [8,6,11],
      [11,9,8],
      [6,7,11],
      [10,11,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.98,5.341],[-5.36,0.829]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.27,0.72],[3.35,4.45,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 5.09,
    sill: false,
    ledge: 2.79,
  },
];

await canalBuilding(survey, facades, {
  slug: "oostenburgerdwarsstraat-2-amsterdam",
  name: "Oostenburgerdwarsstraat 2",
  description: "De gevel aan de waterzijde is circa 6,29 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_08-46-57_01157/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
