// Leidsekruisstraat 15–17 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172329",
  origin: [120800.7,486297.36],
  groundHeight: 44.376,
  groundSamplePoints: [[4.775,3.47],[6.493,1.533],[3.057,5.408],[5.561,4.167]],
  groundNapM: 1.386,
  parts: [
  {
    vertices: [
      [0.634,-7.401,-0.55],
      [-7.217,1.459,-0.55],
      [-1.661,6.514,-0.55],
      [0.33,6.443,-0.55],
      [7.201,-1.307,-0.55],
      [-0.626,6.478,-0.55],
      [5.226,-3.139,-0.55],
      [-5.269,-0.741,-0.55],
      [5.226,-3.139,15.103],
      [7.201,-1.307,12.575],
      [-5.269,-0.741,15.158],
      [0.634,-7.401,15.229],
      [-7.217,1.459,12.447],
      [0.33,6.443,12.519],
      [-1.661,6.514,12.491],
      [-0.626,6.478,13.164],
      [-0.738,3.622,15.031],
    ],
    faces: [
      [6,3,4],
      [6,0,7],
      [7,1,2],
      [7,3,6],
      [3,7,5],
      [5,7,2],
      [9,6,4],
      [6,9,8],
      [10,7,0],
      [0,11,10],
      [12,1,7],
      [7,10,12],
      [3,13,4],
      [9,4,13],
      [1,12,2],
      [14,2,12],
      [5,15,13],
      [13,3,5],
      [8,0,6],
      [0,8,11],
      [2,14,5],
      [15,5,14],
      [8,9,16],
      [15,16,13],
      [13,16,9],
      [16,10,8],
      [11,8,10],
      [10,16,12],
      [14,12,16],
      [15,14,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.661,6.52],[-7.218,1.464]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.04,0.575],[4.23,6.24,0.575],[7.25,9.25,0.575],[10.26,12.26,0.575]],
    depth: 0.41,
    arch: 0,
    crown: 12.9,
    sill: false,
    ledge: 3.56,
  },
  {
    line: [[7.201,-1.3],[0.329,6.449]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,3.06,0.603],[4.25,6.28,0.603],[7.29,9.31,0.603],[10.32,12.34,0.603]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "leidsekruisstraat-1517-amsterdam",
  name: "Leidsekruisstraat 15–17 (Amsterdam)",
  description: "Leidsekruisstraat 15–17 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241211_0954_Track11_Sphere_00102/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004155?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
