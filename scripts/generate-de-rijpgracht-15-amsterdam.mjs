// De Rijpgracht 15 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012154479",
  origin: [119234.17,487829.73],
  groundHeight: 43.785,
  groundSamplePoints: [[-1.425,6.476],[0.085,6.807],[-2.935,6.144],[-1.65,7.501]],
  groundNapM: 0.795,
  parts: [
  {
    vertices: [
      [4.153,-4.501,-0.55],
      [-1.888,-5.829,-0.55],
      [-4.156,4.486,-0.55],
      [1.885,5.814,-0.55],
      [3.287,-0.564,-0.55],
      [-2.818,-1.598,-0.55],
      [2.487,3.073,-0.55],
      [-3.533,1.656,-0.55],
      [-3.533,1.656,16.511],
      [-2.818,-1.598,12.028],
      [-2.818,-1.598,14.19],
      [-1.888,-5.829,11.887],
      [1.885,5.814,12.886],
      [-4.156,4.486,12.804],
      [2.487,3.073,16.477],
      [4.153,-4.501,11.878],
      [3.287,-0.564,12.01],
      [3.287,-0.564,13.884],
    ],
    faces: [
      [2,3,6],
      [4,0,1],
      [6,5,7],
      [7,2,6],
      [5,4,1],
      [4,5,6],
      [9,7,5],
      [9,10,8],
      [7,9,8],
      [11,5,1],
      [5,11,9],
      [2,13,3],
      [12,3,13],
      [3,12,6],
      [14,6,12],
      [15,1,0],
      [1,15,11],
      [17,9,16],
      [9,17,10],
      [13,2,7],
      [7,8,13],
      [6,14,16],
      [16,4,6],
      [17,16,14],
      [4,16,15],
      [15,0,4],
      [14,12,8],
      [13,8,12],
      [8,10,14],
      [17,14,10],
      [9,11,16],
      [15,16,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.885,5.821],[-4.155,4.493]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.51,3.15,0.72],[4.09,6.23,0.65],[7.24,9.38,0.65],[10.39,12.53,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.45,
    sill: false,
    ledge: 3.7,
  },
];

await canalBuilding(survey, facades, {
  slug: "de-rijpgracht-15-amsterdam",
  name: "De Rijpgracht 15",
  description: "De gevel aan de waterzijde is circa 6,18 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_07_41_39_00757/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
