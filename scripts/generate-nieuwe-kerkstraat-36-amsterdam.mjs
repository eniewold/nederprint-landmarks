// Nieuwe Kerkstraat 36 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180905",
  origin: [122122.47,486326.04],
  groundHeight: 44.639,
  groundSamplePoints: [[-3.352,10.717],[-4.309,10.435],[-2.394,10.998],[-3.648,11.724]],
  groundNapM: 1.649,
  parts: [
  {
    vertices: [
      [-4.89,8.861,-0.55],
      [-1.059,9.988,-0.55],
      [3.696,-5.671,-0.55],
      [1.791,-6.183,-0.55],
      [0.875,-3.124,-0.55],
      [-0.891,-3.682,-0.55],
      [-1.522,-1.601,-0.55],
      [-1.78,-1.674,-0.55],
      [-1.059,9.988,12.701],
      [-4.89,8.861,12.746],
      [-1.78,-1.674,12.645],
      [-1.522,-1.601,12.642],
      [-0.891,-3.682,12.622],
      [0.875,-3.124,12.601],
      [1.791,-6.183,12.572],
      [3.696,-5.671,12.549],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [4,5,6],
      [6,7,0],
      [6,1,4],
      [1,6,0],
      [0,9,8],
      [8,1,0],
      [10,0,7],
      [0,10,9],
      [11,7,6],
      [7,11,10],
      [12,6,5],
      [6,12,11],
      [13,5,4],
      [5,13,12],
      [14,4,3],
      [4,14,13],
      [15,3,2],
      [3,15,14],
      [1,8,15],
      [15,2,1],
      [13,14,15],
      [11,12,13],
      [9,10,11],
      [15,8,13],
      [9,11,8],
      [13,8,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.055,9.985],[-4.886,8.858]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.81,3.7,0.72],[4.22,6.13,0.58],[7.03,8.94,0.58],[10.22,12.12,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 12.67,
    sill: true,
    ledge: 3.94,
  },
  {
    line: [[0.875,-3.124],[1.791,-6.183]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.38,0.72],[4.46,6.34,0.58],[7.24,9.12,0.58],[10.02,11.9,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-kerkstraat-36-amsterdam",
  name: "Nieuwe Kerkstraat 36 (Amsterdam)",
  description: "Nieuwe Kerkstraat 36 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_02560/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003911?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
