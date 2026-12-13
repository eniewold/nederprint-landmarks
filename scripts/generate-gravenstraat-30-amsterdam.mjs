// Gravenstraat 30 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175428",
  origin: [121259.47,487494.75],
  groundHeight: 44.265,
  groundSamplePoints: [[0.745,-4.19],[1.406,-4.113],[0.084,-4.266],[0.866,-5.233]],
  groundNapM: 1.275,
  parts: [
  {
    vertices: [
      [-2.132,2.196,-0.55],
      [0.866,3.019,-0.55],
      [1.745,-0.245,-0.55],
      [1.283,-0.372,-0.55],
      [1.913,-2.709,-0.55],
      [-0.73,-3.015,-0.55],
      [-0.73,-3.015,10.697],
      [1.913,-2.709,10.649],
      [1.283,-0.372,10.881],
      [1.745,-0.245,10.88],
      [0.866,3.019,11.204],
      [-2.132,2.196,11.215],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [7,5,4],
      [5,7,6],
      [3,8,7],
      [7,4,3],
      [9,3,2],
      [3,9,8],
      [1,10,9],
      [9,2,1],
      [6,0,5],
      [0,6,11],
      [0,11,10],
      [10,1,0],
      [8,9,10],
      [6,7,8],
      [10,11,8],
      [6,8,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.731,-3.001],[1.912,-2.696]],
    margin: 0.41,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.88,0.72],[4.96,7.05,0.58],[7.95,10.03,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "gravenstraat-30-amsterdam",
  name: "Gravenstraat 30 (Amsterdam)",
  description: "Gravenstraat 30 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2020/04/21/TMX7316010203-001659/pano_0000_000287/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003742?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
