// Jacob Catskade 88 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012071248",
  origin: [120066.63,488252.04],
  groundHeight: 44.138,
  groundSamplePoints: [[2.192,-2.186],[2.954,-1.421],[1.429,-2.952],[2.935,-2.928]],
  groundNapM: 1.148,
  parts: [
  {
    vertices: [
      [-2.406,-0.256,-0.55],
      [-2.562,-0.106,-0.55],
      [0.305,2.783,-0.55],
      [2.762,0.298,-0.55],
      [-0.29,-2.762,-0.55],
      [-2.628,-0.468,-0.55],
      [-0.29,-2.762,3.016],
      [2.762,0.298,3.034],
      [-2.562,-0.106,2.993],
      [-2.406,-0.256,2.995],
      [0.305,2.783,3.01],
      [-2.628,-0.468,2.994],
    ],
    faces: [
      [0,1,2],
      [0,3,4],
      [4,5,0],
      [3,0,2],
      [3,7,6],
      [6,4,3],
      [8,1,0],
      [0,9,8],
      [8,2,1],
      [2,8,10],
      [2,10,3],
      [7,3,10],
      [11,5,4],
      [4,6,11],
      [5,11,0],
      [9,0,11],
      [10,8,9],
      [6,7,9],
      [9,11,6],
      [10,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.29,-2.764],[2.761,0.297]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.34,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-catskade-88-amsterdam",
  name: "Jacob Catskade 88",
  description: "De gevel aan de waterzijde is circa 4,32 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_07-44-47_02034/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
