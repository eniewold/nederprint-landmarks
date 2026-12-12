// Christoffel Plantijngracht 5 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012090305",
  origin: [116106.37,485970.66],
  groundHeight: 42.193,
  groundSamplePoints: [[8.134,5.642],[6.28,8.32],[9.987,2.965],[8.997,6.24]],
  groundNapM: -0.797,
  parts: [
  {
    vertices: [
      [-10.737,0.483,-0.55],
      [3.317,10.229,-0.55],
      [10.729,-0.482,-0.55],
      [-3.332,-10.232,-0.55],
      [6.986,4.927,-0.55],
      [-7.101,-4.778,-0.55],
      [3.317,10.229,2.96],
      [-10.737,0.483,2.928],
      [-7.101,-4.778,5.388],
      [-3.332,-10.232,2.889],
      [6.986,4.927,5.44],
      [10.729,-0.482,2.96],
    ],
    faces: [
      [5,1,4],
      [4,2,3],
      [1,5,0],
      [4,3,5],
      [0,7,1],
      [6,1,7],
      [7,0,5],
      [5,8,7],
      [9,5,3],
      [5,9,8],
      [1,6,4],
      [10,4,6],
      [9,3,2],
      [2,11,9],
      [4,10,11],
      [11,2,4],
      [7,8,6],
      [10,6,8],
      [8,9,10],
      [11,10,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[10.73,-0.481],[3.317,10.229]],
    margin: 0.24,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,2.72,0.72]],
    depth: 0.36,
    arch: 0,
    crown: 3.36,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "christoffel-plantijngracht-5-amsterdam",
  name: "Christoffel Plantijngracht 5",
  description: "De gevel aan de waterzijde is circa 13,03 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2020/05/06/TMX7316010203-001690/pano_0000_000163/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
