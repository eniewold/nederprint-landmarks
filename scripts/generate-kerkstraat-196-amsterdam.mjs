// Kerkstraat 196 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167564",
  origin: [121163.12,486245.34],
  groundHeight: 44.685,
  groundSamplePoints: [[1.537,6.845],[0.521,7.081],[2.553,6.61],[1.774,7.868]],
  groundNapM: 1.695,
  parts: [
  {
    vertices: [
      [0.808,-5.978,-0.55],
      [-3.262,-5.071,-0.55],
      [-0.8,6.014,-0.55],
      [3.263,5.072,-0.55],
      [0.031,-5.805,-0.55],
      [-1.356,-5.496,-0.55],
      [1.321,5.522,-0.55],
      [2.662,5.211,-0.55],
      [0.808,-5.978,9.472],
      [3.263,5.072,9.55],
      [2.662,5.211,9.607],
      [-0.8,6.014,8.212],
      [-3.262,-5.071,8.611],
      [-1.356,-5.496,11.981],
      [0.031,-5.805,9.545],
      [1.321,5.522,11.968],
    ],
    faces: [
      [7,0,4],
      [2,5,1],
      [5,2,6],
      [0,7,3],
      [5,6,4],
      [6,7,4],
      [3,9,8],
      [8,0,3],
      [7,10,9],
      [9,3,7],
      [11,2,1],
      [1,12,11],
      [12,1,5],
      [5,13,12],
      [8,4,0],
      [4,8,14],
      [2,11,6],
      [15,6,11],
      [14,5,4],
      [5,14,13],
      [6,15,10],
      [10,7,6],
      [8,9,10],
      [10,14,8],
      [12,15,11],
      [15,12,13],
      [13,14,10],
      [10,15,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.263,5.059],[-0.8,6.002]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.97,0.72],[4.16,6.03,0.65],[7.04,8.91,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 9.55,
    sill: false,
    ledge: 3.49,
  },
  {
    line: [[-3.263,-5.083],[0.808,-5.991]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.95,0.72],[4.14,5.99,0.65],[7.0,8.84,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "kerkstraat-196-amsterdam",
  name: "Kerkstraat 196 (Amsterdam)",
  description: "Kerkstraat 196 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-21-55_00336/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003990?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
