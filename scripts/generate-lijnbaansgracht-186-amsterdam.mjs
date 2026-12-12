// Lijnbaansgracht 186 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174149",
  origin: [120367.25,486879.28],
  groundHeight: 43.89,
  groundSamplePoints: [[-4.492,-2.043],[-5.24,-0.246],[-3.745,-3.841],[-5.462,-2.447]],
  groundNapM: 0.9,
  parts: [
  {
    vertices: [
      [1.579,5.1,-0.55],
      [4.878,-1.943,-0.55],
      [-1.75,-5.125,-0.55],
      [-4.739,2.062,-0.55],
      [3.341,1.339,-0.55],
      [3.408,-2.649,-0.55],
      [-4.674,2.097,-0.55],
      [1.579,5.1,15.525],
      [-4.674,2.097,15.476],
      [3.408,-2.649,15.52],
      [3.408,-2.649,12.795],
      [1.545,-0.621,12.475],
      [1.545,-0.621,15.512],
      [3.341,1.339,15.528],
      [3.341,1.339,13.331],
      [-4.739,2.062,15.475],
      [-1.75,-5.125,15.479],
      [2.024,1.749,12.961],
      [2.024,1.749,15.52],
      [2.89,0.796,13.109],
      [2.89,0.796,15.524],
      [4.878,-1.943,13.371],
    ],
    faces: [
      [4,1,5],
      [6,2,3],
      [4,6,0],
      [2,4,5],
      [4,2,6],
      [6,8,0],
      [7,0,8],
      [11,12,10],
      [9,10,12],
      [0,7,14],
      [14,4,0],
      [13,14,7],
      [15,3,2],
      [2,16,15],
      [17,18,12],
      [12,11,17],
      [18,17,19],
      [19,20,18],
      [3,15,6],
      [8,6,15],
      [10,5,1],
      [1,21,10],
      [10,2,5],
      [10,9,16],
      [2,10,16],
      [4,14,1],
      [21,1,14],
      [14,13,20],
      [20,19,14],
      [10,21,19],
      [17,11,19],
      [14,19,21],
      [10,19,11],
      [16,9,12],
      [8,15,16],
      [20,13,18],
      [16,12,8],
      [7,8,18],
      [7,18,13],
      [12,18,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.741,2.07],[-1.751,-5.12]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.63,3.03,0.72],[4.26,6.18,0.65],[7.32,9.23,0.65],[10.24,12.16,0.65],[13.17,15.08,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.44,
    sill: false,
    ledge: 3.44,
  },
];

await canalBuilding(survey, facades, {
  slug: "lijnbaansgracht-186-amsterdam",
  name: "Lijnbaansgracht 186",
  description: "De gevel aan de waterzijde is circa 7,79 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_01789/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
