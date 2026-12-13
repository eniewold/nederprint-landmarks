// Waterlooplein 199–203 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182514",
  origin: [122015.27,486831.0],
  groundHeight: 43.626,
  groundSamplePoints: [[-7.308,-10.747],[-6.168,-11.534],[-8.448,-9.959],[-7.905,-11.611]],
  groundNapM: 0.636,
  parts: [
  {
    vertices: [
      [-8.821,-8.074,-0.55],
      [4.24,11.189,-0.55],
      [8.826,8.08,-0.55],
      [-4.261,-11.224,-0.55],
      [-2.869,0.703,-0.55],
      [1.719,-2.405,-0.55],
      [4.24,11.189,5.04],
      [-2.869,0.703,5.357],
      [1.719,-2.405,13.754],
      [1.719,-2.405,5.285],
      [-2.869,0.703,13.646],
      [-8.821,-8.074,13.741],
      [8.826,8.08,4.968],
      [-4.261,-11.224,13.849],
    ],
    faces: [
      [5,1,2],
      [0,5,3],
      [5,0,4],
      [1,5,4],
      [6,1,4],
      [4,7,6],
      [7,10,9],
      [8,9,10],
      [7,4,0],
      [7,11,10],
      [11,7,0],
      [1,6,12],
      [12,2,1],
      [11,0,3],
      [3,13,11],
      [2,12,5],
      [9,5,12],
      [9,8,13],
      [3,5,9],
      [9,13,3],
      [6,7,9],
      [9,12,6],
      [10,11,8],
      [13,8,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-8.821,-8.061],[-4.261,-11.211]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.25,0.597],[4.44,6.64,0.597],[7.65,9.86,0.597],[10.87,13.08,0.597]],
    depth: 0.41,
    arch: 0,
    crown: 13.72,
    sill: false,
    ledge: 3.77,
  },
];

await canalBuilding(survey, facades, {
  slug: "waterlooplein-199203-amsterdam",
  name: "Waterlooplein 199–203 (Amsterdam)",
  description: "Waterlooplein 199–203 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2020/04/21/TMX7316010203-001658/pano_0000_001103/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004822?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
