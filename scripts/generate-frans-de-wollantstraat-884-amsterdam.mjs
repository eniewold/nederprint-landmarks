// Frans de Wollantstraat 8–84 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180813",
  origin: [124012.1,487107.87],
  groundHeight: 43.975,
  groundSamplePoints: [[12.121,-1.576],[9.688,14.652],[14.553,-17.805],[13.159,-1.421]],
  groundNapM: 0.985,
  parts: [
  {
    vertices: [
      [15.651,-34.233,-0.55],
      [-21.583,3.55,-0.55],
      [5.722,30.485,-0.55],
      [5.805,29.956,-0.55],
      [6.001,30.15,-0.55],
      [8.175,15.645,-0.55],
      [-12.878,-5.282,-0.55],
      [8.175,15.645,15.617],
      [8.175,15.645,8.493],
      [-12.878,-5.282,8.472],
      [-12.878,-5.282,15.521],
      [-21.583,3.55,8.506],
      [15.651,-34.233,15.587],
      [5.722,30.485,8.533],
      [6.001,30.15,8.532],
      [5.805,29.956,8.532],
    ],
    faces: [
      [5,0,6],
      [3,1,2],
      [3,4,5],
      [5,1,3],
      [1,5,6],
      [9,10,8],
      [7,8,10],
      [9,1,6],
      [1,9,11],
      [9,6,0],
      [9,12,10],
      [12,9,0],
      [8,7,12],
      [0,5,8],
      [8,12,0],
      [1,11,2],
      [13,2,11],
      [4,14,8],
      [8,5,4],
      [3,15,14],
      [14,4,3],
      [2,13,15],
      [15,3,2],
      [7,10,12],
      [8,14,15],
      [11,9,8],
      [15,13,11],
      [11,8,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.921,30.681],[-21.583,3.549]],
    margin: 0.44,
    bays: 13,
    entrance: 6,
    storeys: [[0.53,2.61,0.676],[3.8,5.31,0.65],[6.32,7.83,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 8.47,
    sill: false,
    ledge: 3.13,
  },
];

await canalBuilding(survey, facades, {
  slug: "frans-de-wollantstraat-884-amsterdam",
  name: "Frans de Wollantstraat 8–84 (Amsterdam)",
  description: "Frans de Wollantstraat 8–84 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 13 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000000886?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
