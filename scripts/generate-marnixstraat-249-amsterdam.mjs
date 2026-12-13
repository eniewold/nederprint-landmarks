// Marnixstraat 249 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173516",
  origin: [120294.09,487659.54],
  groundHeight: 44.299,
  groundSamplePoints: [[-4.045,1.6],[-5.0,-0.842],[-3.09,4.042],[-5.023,1.983]],
  groundNapM: 1.309,
  parts: [
  {
    vertices: [
      [0.888,-5.99,-0.55],
      [-4.693,-3.787,-0.55],
      [-0.874,5.982,-0.55],
      [4.701,3.761,-0.55],
      [4.548,3.372,-0.55],
      [1.037,-5.607,-0.55],
      [-4.599,-3.546,-0.55],
      [-0.564,5.859,-0.55],
      [-0.564,5.859,13.196],
      [-0.564,5.859,13.21],
      [1.051,2.525,16.654],
      [-0.874,5.982,12.791],
      [-4.599,-3.546,12.904],
      [-4.693,-3.787,12.513],
      [4.701,3.761,13.062],
      [0.888,-5.99,12.426],
      [1.037,-5.607,13.048],
      [4.548,3.372,13.119],
      [4.548,3.372,13.651],
      [4.21,3.565,13.584],
      [-0.883,-2.314,16.663],
    ],
    faces: [
      [6,0,1],
      [7,6,2],
      [4,7,3],
      [0,6,5],
      [7,4,6],
      [5,6,4],
      [9,10,8],
      [2,11,7],
      [8,7,11],
      [9,8,11],
      [13,6,1],
      [6,13,12],
      [7,8,14],
      [14,3,7],
      [15,1,0],
      [1,15,13],
      [11,2,6],
      [6,12,11],
      [5,16,15],
      [15,0,5],
      [4,17,16],
      [16,5,4],
      [17,18,19],
      [3,14,4],
      [17,4,14],
      [18,17,14],
      [12,20,10],
      [12,9,11],
      [9,12,10],
      [16,20,12],
      [12,13,15],
      [15,16,12],
      [16,17,20],
      [10,20,17],
      [19,10,17],
      [8,10,19],
      [19,18,14],
      [14,8,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.878,5.993],[-4.698,-3.776]],
    margin: 0.44,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,3.66,0.511],[4.74,6.82,0.511],[7.72,9.8,0.511],[10.7,12.78,0.511]],
    depth: 0.41,
    arch: 0.35,
    crown: 13.42,
    sill: true,
    ledge: 4.18,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-249-amsterdam",
  name: "Marnixstraat 249 (Amsterdam)",
  description: "Marnixstraat 249 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 5 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_08-04-10_02152/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004272?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
