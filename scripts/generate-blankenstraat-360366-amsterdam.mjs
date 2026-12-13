// Blankenstraat 360–366 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170773",
  origin: [123943.24,487054.99],
  groundHeight: 43.856,
  groundSamplePoints: [[-5.764,5.834],[-3.173,8.396],[-8.355,3.271],[-6.502,6.58]],
  groundNapM: 0.866,
  parts: [
  {
    vertices: [
      [-0.342,-10.014,-0.55],
      [-9.995,-0.249,-0.55],
      [0.367,10.001,-0.55],
      [9.986,0.276,-0.55],
      [-9.995,-0.249,11.185],
      [-0.342,-10.014,11.153],
      [9.986,0.276,11.158],
      [0.367,10.001,11.19],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [5,0,3],
      [3,6,5],
      [1,4,2],
      [7,2,4],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.367,9.999],[-9.996,-0.251]],
    margin: 0.44,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,2.6,0.657],[3.79,5.36,0.65],[6.37,7.93,0.65],[8.94,10.51,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 11.15,
    sill: false,
    ledge: 3.12,
  },
  {
    line: [[-0.342,-10.016],[9.986,0.275]],
    margin: 0.44,
    bays: 5,
    entrance: -1,
    storeys: [[0.53,2.6,0.657],[3.79,5.34,0.65],[6.35,7.91,0.65],[8.92,10.48,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "blankenstraat-360366-amsterdam",
  name: "Blankenstraat 360–366 (Amsterdam)",
  description: "Blankenstraat 360–366 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 5 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-10-01_07-53-31_00029/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002951?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
