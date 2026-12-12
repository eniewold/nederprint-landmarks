// Pand bij Burgemeester Cramergracht (197873) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012197873",
  origin: [117338.85,487664.77],
  groundHeight: 43.419,
  groundSamplePoints: [[3.285,-0.818],[3.087,-1.631],[3.483,-0.006],[4.305,-1.067]],
  groundNapM: 0.429,
  parts: [
  {
    vertices: [
      [1.578,-2.114,-0.55],
      [-2.04,-1.164,-0.55],
      [-2.019,-1.078,-0.55],
      [-2.404,-0.975,-0.55],
      [-1.599,2.092,-0.55],
      [2.427,1.122,-0.55],
      [1.578,-2.114,2.762],
      [2.427,1.122,2.745],
      [-2.019,-1.078,2.792],
      [-2.04,-1.164,2.792],
      [-2.404,-0.975,2.795],
      [-1.599,2.092,2.78],
    ],
    faces: [
      [0,1,2],
      [2,3,4],
      [2,5,0],
      [5,2,4],
      [5,7,0],
      [6,0,7],
      [8,2,1],
      [1,9,8],
      [8,3,2],
      [3,8,10],
      [4,11,7],
      [7,5,4],
      [11,4,3],
      [3,10,11],
      [6,1,0],
      [1,6,9],
      [11,10,8],
      [6,7,8],
      [8,9,6],
      [11,8,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.578,-2.124],[2.369,1.126]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.07,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.427,-1.073],[1.578,-2.124]],
    margin: 0.33,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.09,0.65]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-burgemeester-cramergracht-197873-amsterdam",
  name: "Pand bij Burgemeester Cramergracht (197873)",
  description: "De gevel aan de waterzijde is circa 3,34 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_12-13-00_01048/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
