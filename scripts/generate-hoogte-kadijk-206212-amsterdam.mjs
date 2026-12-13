// Hoogte Kadijk 206–212 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180626",
  origin: [123064.16,486800.57],
  groundHeight: 45.678,
  groundSamplePoints: [[3.312,5.699],[0.912,7.095],[5.711,4.302],[3.84,6.606]],
  groundNapM: 2.688,
  parts: [
  {
    vertices: [
      [-2.103,7.07,-0.55],
      [-2.012,7.232,-0.55],
      [7.429,1.737,-0.55],
      [2.158,-7.317,-0.55],
      [-7.424,-1.742,-0.55],
      [-2.262,7.162,-0.55],
      [-7.424,-1.742,10.147],
      [2.158,-7.317,10.157],
      [-2.012,7.232,10.153],
      [-2.103,7.07,10.153],
      [7.429,1.737,10.164],
      [-2.262,7.162,10.153],
    ],
    faces: [
      [0,1,2],
      [0,3,4],
      [4,5,0],
      [3,0,2],
      [6,4,3],
      [3,7,6],
      [8,1,0],
      [0,9,8],
      [1,8,2],
      [10,2,8],
      [2,10,7],
      [7,3,2],
      [6,5,4],
      [5,6,11],
      [5,11,9],
      [9,0,5],
      [10,8,9],
      [6,7,9],
      [9,11,6],
      [10,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.431,1.739],[-2.166,7.325]],
    margin: 0.44,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,3.16,0.632],[4.35,6.41,0.632],[7.42,9.47,0.632]],
    depth: 0.41,
    arch: 0,
    crown: 10.11,
    sill: false,
    ledge: 3.68,
  },
  {
    line: [[-2.166,7.325],[-7.421,-1.741]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,3.16,0.608],[4.35,6.4,0.608],[7.41,9.47,0.608]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-7.421,-1.741],[2.16,-7.315]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,3.16,0.632],[4.35,6.4,0.632],[7.41,9.47,0.632]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "hoogte-kadijk-206212-amsterdam",
  name: "Hoogte Kadijk 206–212 (Amsterdam)",
  description: "Hoogte Kadijk 206–212 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241210_1246_Track06_Sphere_00046/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003592?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
