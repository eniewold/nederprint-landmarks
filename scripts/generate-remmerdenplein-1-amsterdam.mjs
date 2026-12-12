// Remmerdenplein 1 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012216334",
  origin: [126828.0,479020.72],
  groundHeight: 40.835,
  groundSamplePoints: [[2.902,0.797],[2.654,1.704],[3.915,1.075],[3.666,1.982]],
  groundNapM: -2.155,
  parts: [
  {
    vertices: [
      [2.1,-1.372,-0.55],
      [-1.108,-2.24,-0.55],
      [-2.099,1.376,-0.55],
      [1.104,2.254,-0.55],
      [-1.108,-2.24,3.693],
      [2.1,-1.372,3.692],
      [1.104,2.254,3.673],
      [-2.099,1.376,3.674],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.098,-1.373],[1.103,2.253]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.0,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 3.64,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "remmerdenplein-1-amsterdam",
  name: "Remmerdenplein 1",
  description: "De gevel aan de waterzijde is circa 3,76 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-11_07-44-05_01667/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
