// Olifantswerf 5 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180580",
  origin: [123216.11,487341.03],
  groundHeight: 44.182,
  groundSamplePoints: [[-4.061,4.006],[-4.957,3.1],[-3.164,4.913],[-4.807,4.745]],
  groundNapM: 1.192,
  parts: [
  {
    vertices: [
      [-4.893,1.254,-0.55],
      [-1.307,4.882,-0.55],
      [4.886,-1.242,-0.55],
      [1.302,-4.871,-0.55],
      [-1.307,4.882,13.773],
      [-4.893,1.254,13.759],
      [4.886,-1.242,13.828],
      [1.302,-4.871,13.815],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,1,0],
      [1,5,4],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [2,6,7],
      [7,3,2],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.302,-4.881],[4.886,-1.253]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.26,0.554],[4.45,6.67,0.554],[7.68,9.9,0.554],[10.91,13.14,0.554]],
    depth: 0.41,
    arch: 0,
    crown: 13.78,
    sill: false,
    ledge: 3.78,
  },
  {
    line: [[-1.308,4.871],[-4.893,1.244]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.25,0.554],[4.44,6.65,0.554],[7.66,9.87,0.554],[10.88,13.09,0.554]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "olifantswerf-5-amsterdam",
  name: "Olifantswerf 5 (Amsterdam)",
  description: "Olifantswerf 5 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/03/18/TMX7316010203-002048/pano_0000_000515/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005359?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
