// Touwbaanpark 10 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181594",
  origin: [123370.62,486968.56],
  groundHeight: 44.269,
  groundSamplePoints: [[-2.251,2.333],[-1.656,2.91],[-2.982,3.086],[-2.388,3.663]],
  groundNapM: 1.279,
  parts: [
  {
    vertices: [
      [-0.12,2.529,-0.55],
      [2.49,-0.2,-0.55],
      [0.112,-2.51,-0.55],
      [-2.5,0.219,-0.55],
      [0.112,-2.51,2.989],
      [2.49,-0.2,2.998],
      [-2.5,0.219,2.982],
      [-0.12,2.529,2.991],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,2,1],
      [1,5,4],
      [6,3,2],
      [2,4,6],
      [3,6,0],
      [7,0,6],
      [0,7,1],
      [5,1,7],
      [6,4,5],
      [5,7,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.121,2.519],[-2.5,0.209]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.31,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "touwbaanpark-10-amsterdam",
  name: "Touwbaanpark 10",
  description: "De gevel aan de waterzijde is circa 3,32 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2017/04/05/TMX7316010203-000247/pano_0000_000874/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
