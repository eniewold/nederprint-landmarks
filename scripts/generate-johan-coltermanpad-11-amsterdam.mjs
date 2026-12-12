// Johan Coltermanpad 11 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012239331",
  origin: [115363.94,488173.62],
  groundHeight: 42.317,
  groundSamplePoints: [[-0.119,6.363],[1.307,6.39],[-1.545,6.336],[-0.139,7.413]],
  groundNapM: -0.673,
  parts: [
  {
    vertices: [
      [-2.941,4.965,-0.55],
      [2.762,5.071,-0.55],
      [2.949,-4.935,-0.55],
      [-2.754,-5.071,-0.55],
      [2.762,5.071,9.019],
      [-2.941,4.965,9.051],
      [2.949,-4.935,8.835],
      [-2.754,-5.071,8.867],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.758,5.067],[-2.945,4.96]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.59,2.85,0.72],[3.88,5.56,0.65],[6.44,8.12,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.98,
    sill: false,
    ledge: 3.3,
  },
];

await canalBuilding(survey, facades, {
  slug: "johan-coltermanpad-11-amsterdam",
  name: "Johan Coltermanpad 11",
  description: "De gevel aan de waterzijde is circa 5,7 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2020/08/20/TMX7316010203-001883/pano_0001_003851/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
