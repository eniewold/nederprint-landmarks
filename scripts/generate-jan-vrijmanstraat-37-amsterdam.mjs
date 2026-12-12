// Jan Vrijmanstraat 37 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012158408",
  origin: [128703.2,484830.97],
  groundHeight: 44.957,
  groundSamplePoints: [[4.521,5.157],[3.506,6.052],[5.537,4.263],[5.215,5.945]],
  groundNapM: 1.967,
  parts: [
  {
    vertices: [
      [-1.588,-5.927,-0.55],
      [-5.654,-2.354,-0.55],
      [1.599,5.934,-0.55],
      [5.661,2.356,-0.55],
      [-0.056,-4.177,-0.55],
      [3.687,0.1,-0.55],
      [5.661,2.356,9.071],
      [1.599,5.934,8.966],
      [-5.654,-2.354,9.208],
      [-1.588,-5.927,9.312],
      [3.687,0.1,11.837],
      [3.687,0.1,9.137],
      [0.61,2.925,9.054],
      [0.61,2.925,11.788],
      [-2.695,-1.216,9.175],
      [-2.695,-1.216,11.802],
      [-0.056,-4.177,9.262],
      [-0.056,-4.177,11.849],
    ],
    faces: [
      [4,0,1],
      [5,2,3],
      [1,5,4],
      [5,1,2],
      [2,7,3],
      [6,3,7],
      [7,2,1],
      [1,8,7],
      [8,1,0],
      [0,9,8],
      [12,13,11],
      [10,11,13],
      [13,12,14],
      [14,15,13],
      [3,6,5],
      [11,5,6],
      [15,14,16],
      [16,17,15],
      [11,10,16],
      [4,5,11],
      [17,16,10],
      [16,4,11],
      [4,16,0],
      [9,0,16],
      [13,15,10],
      [17,10,15],
      [11,6,12],
      [9,16,14],
      [7,12,6],
      [8,9,14],
      [12,7,8],
      [8,14,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.66,2.355],[1.598,5.933]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.77,0.72],[3.96,5.64,0.65],[6.65,8.32,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.96,
    sill: false,
    ledge: 3.29,
  },
];

await canalBuilding(survey, facades, {
  slug: "jan-vrijmanstraat-37-amsterdam",
  name: "Jan Vrijmanstraat 37",
  description: "De gevel aan de waterzijde is circa 5,41 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000146/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
