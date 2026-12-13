// Laagte Kadijk 58 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012239320",
  origin: [122872.35,486889.73],
  groundHeight: 44.246,
  groundSamplePoints: [[-2.635,-4.482],[-0.581,-5.689],[-4.689,-3.275],[-3.167,-5.387]],
  groundNapM: 1.256,
  parts: [
  {
    vertices: [
      [-6.061,-0.905,-0.55],
      [-2.16,5.734,-0.55],
      [6.055,0.907,-0.55],
      [2.154,-5.733,-0.55],
      [-6.061,-0.905,7.001],
      [4.535,-1.681,-0.55],
      [-3.645,3.207,-0.55],
      [-3.645,3.207,6.933],
      [-2.16,5.734,3.604],
      [6.055,0.907,3.622],
      [2.154,-5.733,7.097],
      [4.535,-1.681,7.031],
    ],
    faces: [
      [5,3,0],
      [2,6,1],
      [6,2,5],
      [6,5,0],
      [7,6,0],
      [0,4,7],
      [8,1,6],
      [6,7,8],
      [1,8,2],
      [9,2,8],
      [4,0,3],
      [3,10,4],
      [2,9,5],
      [11,5,9],
      [5,11,3],
      [10,3,11],
      [8,7,9],
      [11,9,7],
      [7,4,11],
      [10,11,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.059,-0.904],[2.157,-5.732]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.21,0.674],[4.4,6.33,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 6.97,
    sill: false,
    ledge: 3.73,
  },
  {
    line: [[6.057,0.908],[-2.158,5.735]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.53,0.674]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "laagte-kadijk-58-amsterdam",
  name: "Laagte Kadijk 58 (Amsterdam)",
  description: "Laagte Kadijk 58 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_06-21-49_01692/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004114?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
