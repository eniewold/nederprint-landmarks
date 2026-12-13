// Laurierstraat 77 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169949",
  origin: [120470.52,487233.59],
  groundHeight: 44.108,
  groundSamplePoints: [[3.176,-7.729],[1.877,-8.263],[4.475,-7.195],[3.575,-8.7]],
  groundNapM: 1.118,
  parts: [
  {
    vertices: [
      [-5.266,5.396,-0.55],
      [-0.072,7.541,-0.55],
      [5.261,-5.426,-0.55],
      [0.065,-7.562,-0.55],
      [-4.945,4.613,-0.55],
      [0.227,6.812,-0.55],
      [-5.266,5.396,8.788],
      [-4.945,4.613,11.333],
      [-0.072,7.541,8.953],
      [0.227,6.812,11.322],
      [0.065,-7.562,11.957],
      [5.261,-5.426,11.949],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [6,0,4],
      [4,7,6],
      [0,6,1],
      [8,1,6],
      [1,8,5],
      [9,5,8],
      [7,4,3],
      [3,10,7],
      [11,3,2],
      [3,11,10],
      [5,9,2],
      [11,2,9],
      [6,7,8],
      [9,8,7],
      [7,10,11],
      [11,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.073,7.554],[-5.267,5.409]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.59,3.29,0.603],[4.14,6.27,0.603],[7.28,9.42,0.603]],
    depth: 0.41,
    arch: 0,
    crown: 10.34,
    sill: false,
    ledge: 3.75,
  },
  {
    line: [[0.064,-7.549],[5.261,-5.412]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.79,0.603],[3.98,5.73,0.603],[6.74,8.5,0.603],[9.51,11.26,0.603]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "laurierstraat-77-amsterdam",
  name: "Laurierstraat 77 (Amsterdam)",
  description: "Laurierstraat 77 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_01521/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004137?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
