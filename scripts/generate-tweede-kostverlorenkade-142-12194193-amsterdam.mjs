// Tweede Kostverlorenkade 142 · pand 194193 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012194193",
  origin: [119038.94,486294.97],
  groundHeight: 43.404,
  groundSamplePoints: [[0.036,3.529],[2.738,-1.481]],
  groundNapM: 0.414,
  parts: [
  {
    vertices: [
      [-1.01,-1.908,-0.55],
      [-2.351,-0.678,-0.55],
      [-0.731,2.322,-0.55],
      [1.019,1.882,-0.55],
      [2.36,0.652,-0.55],
      [0.74,-2.348,-0.55],
      [-2.351,-0.678,3.07],
      [-1.01,-1.908,3.046],
      [1.019,1.882,3.11],
      [-0.731,2.322,3.121],
      [2.36,0.652,3.086],
      [0.74,-2.348,3.035],
    ],
    faces: [
      [3,1,2],
      [0,3,4],
      [4,5,0],
      [1,3,0],
      [7,1,0],
      [1,7,6],
      [2,9,8],
      [8,3,2],
      [6,2,1],
      [2,6,9],
      [3,8,10],
      [10,4,3],
      [11,0,5],
      [0,11,7],
      [4,10,11],
      [11,5,4],
      [6,7,8],
      [8,9,6],
      [11,10,7],
      [8,7,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.731,2.33],[-2.351,-0.67]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.4,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "tweede-kostverlorenkade-142-12194193-amsterdam",
  name: "Tweede Kostverlorenkade 142 · pand 194193",
  description: "De gevel aan de waterzijde is circa 3,41 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/18/TMX7316010203-001969/pano_0000_000271/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
