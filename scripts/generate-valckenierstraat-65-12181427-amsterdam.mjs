// Valckenierstraat 65 · pand 181427 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181427",
  origin: [122870.69,486260.79],
  groundHeight: 43.625,
  groundSamplePoints: [[3.844,3.272],[5.434,1.655],[4.848,3.578],[4.429,1.349]],
  groundNapM: 0.635,
  parts: [
  {
    vertices: [
      [2.038,4.56,-0.55],
      [4.307,-2.89,-0.55],
      [-1.974,-4.801,-0.55],
      [-4.204,2.533,-0.55],
      [-3.953,2.614,-0.55],
      [-4.056,2.967,-0.55],
      [1.834,4.761,-0.55],
      [1.911,4.519,-0.55],
      [4.307,-2.89,3.262],
      [2.038,4.56,3.25],
      [1.911,4.519,3.251],
      [-4.204,2.533,3.316],
      [-1.974,-4.801,3.328],
      [-3.953,2.614,3.313],
      [-4.056,2.967,3.313],
      [1.834,4.761,3.251],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [7,5,6],
      [1,7,0],
      [5,7,4],
      [1,4,7],
      [0,9,1],
      [8,1,9],
      [7,10,9],
      [9,0,7],
      [11,3,2],
      [2,12,11],
      [8,2,1],
      [2,8,12],
      [3,11,13],
      [13,4,3],
      [14,5,4],
      [4,13,14],
      [6,15,10],
      [10,7,6],
      [5,14,15],
      [15,6,5],
      [8,9,10],
      [11,12,13],
      [15,14,10],
      [8,13,12],
      [13,10,14],
      [13,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.309,-2.889],[1.967,4.801]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,2.58,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.967,4.801],[-4.31,2.889]],
    margin: 0.52,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.58,0.58]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "valckenierstraat-65-12181427-amsterdam",
  name: "Valckenierstraat 65 · pand 181427",
  description: "De gevel aan de waterzijde is circa 8,04 m breed. Het model heeft 4 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_10-17-35_00068/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
