// Marnixstraat 134 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173514",
  origin: [120269.3,487665.21],
  groundHeight: 44.43,
  groundSamplePoints: [[4.968,-1.959],[3.78,-4.976],[6.157,1.058],[5.945,-2.344]],
  groundNapM: 1.44,
  parts: [
  {
    vertices: [
      [1.34,-7.509,-0.55],
      [-6.089,-4.581,-0.55],
      [-1.334,7.487,-0.55],
      [6.094,4.559,-0.55],
      [2.168,6.107,-0.55],
      [-2.569,-5.968,-0.55],
      [2.168,6.107,15.768],
      [-1.334,7.487,12.748],
      [6.094,4.559,12.479],
      [-6.089,-4.581,12.75],
      [-2.569,-5.968,15.787],
      [1.34,-7.509,12.511],
    ],
    faces: [
      [1,2,4],
      [5,3,0],
      [5,1,4],
      [3,5,4],
      [2,7,4],
      [6,4,7],
      [4,6,8],
      [8,3,4],
      [9,1,5],
      [5,10,9],
      [3,8,0],
      [11,0,8],
      [7,2,1],
      [1,9,7],
      [11,5,0],
      [5,11,10],
      [10,6,9],
      [7,9,6],
      [8,6,10],
      [10,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.335,-7.498],[6.089,4.57]],
    margin: 0.44,
    bays: 6,
    entrance: 0,
    storeys: [[0.53,3.49,0.534],[4.57,6.52,0.534],[7.42,9.37,0.534],[10.27,12.22,0.534]],
    depth: 0.41,
    arch: 0.35,
    crown: 12.86,
    sill: false,
    ledge: 4.01,
  },
  {
    line: [[-1.338,7.497],[-6.094,-4.57]],
    margin: 0.44,
    bays: 6,
    entrance: -1,
    storeys: [[0.53,3.57,0.534],[4.65,6.66,0.534],[7.56,9.57,0.534],[10.47,12.49,0.534]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-134-amsterdam",
  name: "Marnixstraat 134 (Amsterdam)",
  description: "Marnixstraat 134 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 6 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_08-04-10_02152/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004272?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
