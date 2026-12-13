// Korte Marnixstraat 10 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168774",
  origin: [120652.56,488616.36],
  groundHeight: 44.734,
  groundSamplePoints: [[6.707,-2.799],[6.22,-3.981],[7.194,-1.617],[7.678,-3.199]],
  groundNapM: 1.744,
  parts: [
  {
    vertices: [
      [-4.451,4.662,-0.55],
      [6.433,0.083,-0.55],
      [4.693,-4.14,-0.55],
      [4.45,-4.044,-0.55],
      [4.253,-4.548,-0.55],
      [-6.416,-0.112,-0.55],
      [3.606,-4.279,-0.55],
      [5.485,0.481,-0.55],
      [5.485,0.481,15.864],
      [-4.451,4.662,15.606],
      [6.433,0.083,13.055],
      [-6.416,-0.112,15.692],
      [3.606,-4.279,15.951],
      [4.253,-4.548,14.035],
      [4.45,-4.044,14.031],
      [4.693,-4.14,13.317],
    ],
    faces: [
      [3,4,6],
      [7,5,0],
      [3,1,2],
      [5,7,6],
      [1,3,7],
      [6,7,3],
      [0,9,7],
      [8,7,9],
      [7,8,10],
      [10,1,7],
      [11,5,6],
      [6,12,11],
      [9,0,5],
      [5,11,9],
      [3,14,4],
      [13,4,14],
      [13,6,4],
      [6,13,12],
      [15,3,2],
      [3,15,14],
      [1,10,2],
      [15,2,10],
      [12,8,11],
      [9,11,8],
      [12,13,14],
      [10,8,14],
      [14,15,10],
      [12,14,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.485,-4.648],[6.433,0.079]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.01,0.556],[5.09,7.42,0.556],[8.32,10.65,0.556],[11.55,13.88,0.556]],
    depth: 0.41,
    arch: 0.35,
    crown: 14.52,
    sill: true,
    ledge: 4.53,
  },
  {
    line: [[-4.451,4.659],[-6.416,-0.116]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.39,0.561],[4.47,6.41,0.561],[7.31,9.26,0.561],[10.16,12.11,0.561],[13.01,14.96,0.561]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "korte-marnixstraat-10-amsterdam",
  name: "Korte Marnixstraat 10 (Amsterdam)",
  description: "Korte Marnixstraat 10 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_10-57-50_00400/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004082?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
