// Violette Corneliushof 6 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012248119",
  origin: [128755.29,485399.83],
  groundHeight: 44.591,
  groundSamplePoints: [[-5.57,0.774],[1.585,-5.338]],
  groundNapM: 1.601,
  parts: [
  {
    vertices: [
      [1.483,6.762,-0.55],
      [6.524,2.334,-0.55],
      [-1.414,-6.713,-0.55],
      [-6.569,-2.415,-0.55],
      [-3.536,1.042,-0.55],
      [1.937,-2.894,-0.55],
      [-2.708,-5.635,-0.55],
      [1.483,6.762,9.092],
      [-3.536,1.042,6.073],
      [-3.536,1.042,9.062],
      [1.428,-2.528,6.229],
      [1.428,-2.528,6.784],
      [1.428,-2.528,9.009],
      [6.524,2.334,9.032],
      [-6.569,-2.415,6.098],
      [-1.414,-6.713,6.998],
      [1.937,-2.894,6.967],
      [1.937,-2.894,9.004],
      [-2.708,-5.635,6.229],
      [-2.708,-5.635,6.505],
    ],
    faces: [
      [5,0,1],
      [6,5,2],
      [4,6,3],
      [0,5,4],
      [6,4,5],
      [8,0,4],
      [8,9,7],
      [0,8,7],
      [11,8,10],
      [11,12,9],
      [8,11,9],
      [0,7,13],
      [13,1,0],
      [8,4,3],
      [3,14,8],
      [5,16,2],
      [15,2,16],
      [12,11,16],
      [16,17,12],
      [14,3,6],
      [6,18,14],
      [1,13,16],
      [16,5,1],
      [17,16,13],
      [18,6,2],
      [18,15,19],
      [15,18,2],
      [18,19,10],
      [11,10,19],
      [9,12,7],
      [13,7,12],
      [17,13,12],
      [8,14,18],
      [18,10,8],
      [15,16,11],
      [11,19,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.568,-2.411],[-1.414,-6.71]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.77,0.72],[3.96,5.45,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.09,
    sill: false,
    ledge: 3.29,
  },
];

await canalBuilding(survey, facades, {
  slug: "violette-corneliushof-6-amsterdam",
  name: "Violette Corneliushof 6",
  description: "De gevel aan de waterzijde is circa 6,71 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000607/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
