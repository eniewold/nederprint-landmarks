// Marnixstraat 34 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172794",
  origin: [120560.12,488394.76],
  groundHeight: 44.276,
  groundSamplePoints: [[4.62,-1.825],[5.681,0.871],[3.558,-4.521],[5.596,-2.21]],
  groundNapM: 1.286,
  parts: [
  {
    vertices: [
      [5.472,4.024,-0.55],
      [1.24,-6.722,-0.55],
      [-5.494,-4.054,-0.55],
      [-1.249,6.723,-0.55],
      [2.27,5.334,-0.55],
      [5.343,4.07,-0.55],
      [-1.965,-5.452,-0.55],
      [-1.965,-5.452,13.607],
      [1.24,-6.722,9.975],
      [-1.249,6.723,9.799],
      [-5.494,-4.054,9.781],
      [2.27,5.334,13.613],
      [5.472,4.024,9.968],
      [5.343,4.07,10.112],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [6,4,5],
      [5,1,6],
      [2,4,6],
      [8,6,1],
      [6,8,7],
      [10,3,2],
      [3,10,9],
      [3,9,4],
      [11,4,9],
      [10,2,6],
      [6,7,10],
      [0,12,1],
      [8,1,12],
      [5,13,12],
      [12,0,5],
      [4,11,13],
      [13,5,4],
      [9,10,11],
      [7,11,10],
      [8,12,13],
      [11,7,13],
      [8,13,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.24,-6.722],[5.487,4.061]],
    margin: 0.44,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,3.8,0.561],[4.88,6.91,0.561],[7.81,9.85,0.561]],
    depth: 0.41,
    arch: 0.35,
    crown: 10.49,
    sill: true,
    ledge: 4.32,
  },
  {
    line: [[-1.248,6.723],[-5.493,-4.055]],
    margin: 0.44,
    bays: 5,
    entrance: -1,
    storeys: [[0.53,3.71,0.561],[4.79,6.77,0.561],[7.67,9.64,0.561]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-34-amsterdam",
  name: "Marnixstraat 34 (Amsterdam)",
  description: "Marnixstraat 34 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 5 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_10-57-50_00357/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004272?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
