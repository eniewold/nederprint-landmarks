// Jacob Catskade 51 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012160120",
  origin: [120235.2,488230.76],
  groundHeight: 43.329,
  groundSamplePoints: [[-2.434,6.031],[-4.301,5.302],[-0.566,6.761],[-2.816,7.009]],
  groundNapM: 0.339,
  parts: [
  {
    vertices: [
      [-5.679,3.315,-0.55],
      [1.793,6.233,-0.55],
      [5.669,-3.935,-0.55],
      [1.913,-5.367,-0.55],
      [1.506,-4.298,-0.55],
      [-2.232,-5.722,-0.55],
      [4.886,-1.878,-0.55],
      [-2.55,-4.89,-0.55],
      [-2.55,-4.89,13.48],
      [-2.232,-5.722,13.381],
      [1.506,-4.298,13.382],
      [1.913,-5.367,13.254],
      [5.669,-3.935,13.255],
      [4.886,-1.878,13.501],
      [-5.679,3.315,15.745],
      [-2.55,-4.89,16.354],
      [4.886,-1.878,16.38],
      [1.793,6.233,15.778],
    ],
    faces: [
      [4,1,6],
      [4,2,3],
      [4,5,7],
      [1,4,0],
      [2,4,6],
      [0,4,7],
      [9,7,5],
      [7,9,8],
      [11,4,3],
      [4,11,10],
      [11,3,2],
      [2,12,11],
      [9,5,4],
      [4,10,9],
      [6,13,12],
      [12,2,6],
      [8,0,7],
      [8,15,14],
      [0,8,14],
      [15,8,13],
      [13,16,15],
      [1,17,13],
      [13,6,1],
      [16,13,17],
      [0,14,1],
      [17,1,14],
      [11,12,10],
      [8,9,10],
      [13,10,12],
      [13,8,10],
      [15,16,14],
      [17,14,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.793,6.233],[-5.678,3.315]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.39,3.61,0.72],[4.66,7.38,0.65],[8.39,11.1,0.65],[12.11,14.83,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.75,
    sill: false,
    ledge: 4.27,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-catskade-51-amsterdam",
  name: "Jacob Catskade 51",
  description: "De gevel aan de waterzijde is circa 8,02 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_08-56-14_00343/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
