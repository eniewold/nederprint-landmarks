// Christoffel Plantijngracht 1 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012141432",
  origin: [116089.79,485837.14],
  groundHeight: 42.162,
  groundSamplePoints: [[4.746,-13.89],[6.699,-13.236],[2.793,-14.543],[5.079,-14.885]],
  groundNapM: -0.828,
  courts: 0,
  parts: [
  {
    vertices: [
      [-8.219,11.295,-0.55],
      [-0.405,13.91,-0.55],
      [8.225,-11.306,-0.55],
      [0.413,-13.921,-0.55],
      [-4.372,12.583,-0.55],
      [4.182,-12.66,-0.55],
      [8.225,-11.306,2.757],
      [-0.405,13.91,2.801],
      [-4.372,12.583,3.983],
      [-8.219,11.295,2.718],
      [0.413,-13.921,2.722],
      [4.182,-12.66,3.962],
    ],
    faces: [
      [5,4,1],
      [1,2,5],
      [4,3,0],
      [3,4,5],
      [1,7,6],
      [6,2,1],
      [4,8,7],
      [7,1,4],
      [9,0,3],
      [3,10,9],
      [6,5,2],
      [5,6,11],
      [10,3,5],
      [5,11,10],
      [0,9,4],
      [8,4,9],
      [7,8,11],
      [11,6,7],
      [10,11,8],
      [8,9,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.411,-13.917],[8.224,-11.302]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,2.33,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "christoffel-plantijngracht-1-amsterdam",
  name: "Christoffel Plantijngracht 1",
  description: "De gevel aan de waterzijde is circa 8,24 m breed. Het model heeft 4 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/03/22/TMX7316010203-002467/pano_0000_002855/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
