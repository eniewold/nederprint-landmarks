// Czaar Peterstraat 132 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180843",
  origin: [123874.99,487041.77],
  groundHeight: 43.889,
  groundSamplePoints: [[-3.874,3.976],[-4.647,3.208],[-3.101,4.744],[-4.614,4.721]],
  groundNapM: 0.899,
  parts: [
  {
    vertices: [
      [-4.467,1.484,-0.55],
      [-1.377,4.555,-0.55],
      [4.262,-1.12,-0.55],
      [2.662,-2.71,-0.55],
      [3.226,-3.277,-0.55],
      [1.735,-4.758,-0.55],
      [2.892,-2.482,-0.55],
      [-2.753,3.188,-0.55],
      [2.662,-2.71,16.162],
      [2.892,-2.482,16.604],
      [1.735,-4.758,13.327],
      [3.226,-3.277,16.189],
      [-1.377,4.555,13.503],
      [-2.753,3.188,16.328],
      [-4.467,1.484,13.034],
      [4.262,-1.12,13.79],
    ],
    faces: [
      [7,6,3],
      [3,4,5],
      [3,0,7],
      [6,1,2],
      [0,3,5],
      [1,6,7],
      [8,3,6],
      [6,9,8],
      [10,5,4],
      [4,11,10],
      [3,8,4],
      [11,4,8],
      [7,13,12],
      [12,1,7],
      [14,0,5],
      [5,10,14],
      [1,12,2],
      [15,2,12],
      [15,6,2],
      [6,15,9],
      [0,14,7],
      [13,7,14],
      [12,13,9],
      [9,15,12],
      [8,9,13],
      [10,11,8],
      [13,14,8],
      [10,8,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.377,4.554],[-4.468,1.483]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.92,0.72],[5.0,7.26,0.58],[8.16,10.43,0.58],[11.33,13.6,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 14.24,
    sill: true,
    ledge: 4.44,
  },
];

await canalBuilding(survey, facades, {
  slug: "czaar-peterstraat-132-amsterdam",
  name: "Czaar Peterstraat 132 (Amsterdam)",
  description: "Czaar Peterstraat 132 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/06/23/TMX7316010203-002624/pano_0008_000045/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003178?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
