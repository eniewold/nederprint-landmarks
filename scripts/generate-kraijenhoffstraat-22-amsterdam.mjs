// Kraijenhoffstraat 22 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012185488",
  origin: [123836.21,486896.63],
  groundHeight: 43.937,
  groundSamplePoints: [[-4.232,4.251],[-6.151,2.342],[-2.312,6.159],[-4.972,4.995]],
  groundNapM: 0.947,
  parts: [
  {
    vertices: [
      [0.646,6.898,-0.55],
      [0.708,6.961,-0.55],
      [7.112,0.525,-0.55],
      [-0.568,-7.109,-0.55],
      [-7.119,-0.521,-0.55],
      [0.497,7.048,-0.55],
      [-7.119,-0.521,10.233],
      [-0.568,-7.109,10.223],
      [0.497,7.048,10.228],
      [0.646,6.898,10.228],
      [7.112,0.525,10.218],
      [0.708,6.961,10.228],
    ],
    faces: [
      [0,1,2],
      [0,3,4],
      [4,5,0],
      [3,0,2],
      [7,4,3],
      [4,7,6],
      [4,6,8],
      [8,5,4],
      [5,8,9],
      [9,0,5],
      [10,3,2],
      [3,10,7],
      [1,11,10],
      [10,2,1],
      [11,1,0],
      [0,9,11],
      [7,10,9],
      [8,6,9],
      [11,9,10],
      [7,9,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.559,7.109],[-7.119,-0.523]],
    margin: 0.44,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,3.18,0.622],[4.37,6.46,0.622],[7.47,9.55,0.622]],
    depth: 0.41,
    arch: 0,
    crown: 10.19,
    sill: false,
    ledge: 3.7,
  },
  {
    line: [[7.112,0.524],[0.559,7.109]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.18,0.665],[4.37,6.45,0.65],[7.46,9.54,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-0.568,-7.11],[7.112,0.524]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,3.18,0.622],[4.37,6.45,0.622],[7.46,9.54,0.622]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "kraijenhoffstraat-22-amsterdam",
  name: "Kraijenhoffstraat 22 (Amsterdam)",
  description: "Kraijenhoffstraat 22 in Amsterdam. 3 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-10-01_07-53-31_00147/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004056?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
