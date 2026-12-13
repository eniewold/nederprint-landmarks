// Nieuwe Kerkstraat 43 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012186195",
  origin: [122142.68,486361.4],
  groundHeight: 44.961,
  groundSamplePoints: [[-2.462,8.262],[-3.612,7.92],[-1.312,8.603],[-2.761,9.268]],
  groundNapM: 1.971,
  parts: [
  {
    vertices: [
      [-4.381,6.287,-0.55],
      [0.219,7.652,-0.55],
      [4.311,-6.103,-0.55],
      [3.803,-6.254,-0.55],
      [3.867,-6.465,-0.55],
      [-0.219,-7.676,-0.55],
      [3.93,-4.798,-0.55],
      [-1.006,-5.037,-0.55],
      [0.219,7.652,15.093],
      [-4.381,6.287,15.072],
      [-1.006,-5.037,12.221],
      [-1.006,-5.037,15.154],
      [-0.219,-7.676,12.127],
      [3.867,-6.465,12.081],
      [3.803,-6.254,12.088],
      [3.93,-4.798,12.129],
      [3.93,-4.798,15.183],
      [4.311,-6.103,12.083],
    ],
    faces: [
      [7,1,6],
      [6,2,3],
      [3,4,5],
      [1,7,0],
      [7,6,3],
      [7,3,5],
      [0,9,1],
      [8,1,9],
      [10,0,7],
      [10,11,9],
      [0,10,9],
      [13,5,4],
      [5,13,12],
      [3,14,13],
      [13,4,3],
      [16,10,15],
      [10,16,11],
      [17,3,2],
      [3,17,14],
      [6,15,17],
      [17,2,6],
      [12,7,5],
      [7,12,10],
      [1,8,15],
      [15,6,1],
      [16,15,8],
      [17,15,14],
      [12,13,14],
      [10,14,15],
      [10,12,14],
      [9,11,8],
      [16,8,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.216,-7.678],[3.87,-6.467]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.83,0.72],[4.02,5.82,0.65],[6.83,8.62,0.65],[9.63,11.43,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 12.07,
    sill: false,
    ledge: 3.35,
  },
  {
    line: [[0.222,7.65],[-4.378,6.285]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.84,0.52],[4.03,5.87,0.52],[6.88,8.71,0.52],[9.72,11.56,0.52],[12.57,14.4,0.52]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-kerkstraat-43-amsterdam",
  name: "Nieuwe Kerkstraat 43 (Amsterdam)",
  description: "Nieuwe Kerkstraat 43 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_02555/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003911?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
