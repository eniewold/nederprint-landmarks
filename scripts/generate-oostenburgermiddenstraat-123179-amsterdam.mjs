// Oostenburgermiddenstraat 123–179 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012252824",
  origin: [123684.1,487221.35],
  groundHeight: 43.795,
  groundSamplePoints: [[-8.693,8.777],[-12.189,5.298],[-5.198,12.255],[-9.434,9.521]],
  groundNapM: 0.805,
  parts: [
  {
    vertices: [
      [0.764,-14.757,-0.55],
      [-14.731,0.864,-0.55],
      [-0.75,14.777,-0.55],
      [14.728,-0.872,-0.55],
      [5.45,1.681,22.928],
      [5.45,1.681,21.873],
      [7.694,3.357,21.873],
      [7.694,3.357,22.912],
      [5.676,5.389,21.873],
      [5.676,5.389,22.962],
      [-0.75,14.777,21.873],
      [-14.731,0.864,21.876],
      [0.764,-14.757,21.875],
      [14.728,-0.872,21.872],
      [3.701,2.634,21.873],
      [3.701,2.634,22.963],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [7,5,6],
      [5,7,4],
      [8,9,7],
      [7,6,8],
      [1,11,10],
      [10,2,1],
      [13,0,3],
      [0,13,12],
      [2,10,13],
      [13,3,2],
      [12,1,0],
      [1,12,11],
      [9,8,14],
      [14,15,9],
      [4,14,5],
      [14,4,15],
      [5,14,12],
      [11,12,14],
      [5,12,13],
      [11,14,10],
      [6,5,13],
      [8,10,14],
      [6,13,8],
      [10,8,13],
      [7,9,4],
      [15,4,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.764,-14.759],[14.727,-0.873]],
    margin: 0.44,
    bays: 7,
    entrance: 3,
    storeys: [[0.53,2.98,0.65],[4.17,6.16,0.65],[7.17,9.17,0.65],[10.18,12.17,0.65],[13.18,15.18,0.65],[16.19,18.19,0.65],[19.2,21.19,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 21.83,
    sill: false,
    ledge: 3.5,
  },
  {
    line: [[-0.75,14.776],[-14.732,0.863]],
    margin: 0.44,
    bays: 7,
    entrance: -1,
    storeys: [[0.53,2.98,0.651],[4.17,6.16,0.65],[7.17,9.17,0.65],[10.18,12.17,0.65],[13.18,15.18,0.65],[16.19,18.19,0.65],[19.2,21.19,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "oostenburgermiddenstraat-123179-amsterdam",
  name: "Oostenburgermiddenstraat 123–179 (Amsterdam)",
  description: "Oostenburgermiddenstraat 123–179 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 7 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_08-46-57_00976/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002165?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
