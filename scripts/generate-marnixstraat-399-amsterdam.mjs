// Marnixstraat 399 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169873",
  origin: [120499.87,486461.03],
  groundHeight: 44.868,
  groundSamplePoints: [[-6.743,-4.393],[-7.326,-3.282],[-6.16,-5.504],[-7.673,-4.881]],
  groundNapM: 1.878,
  parts: [
  {
    vertices: [
      [4.899,5.854,-0.55],
      [6.894,1.878,-0.55],
      [-4.382,-5.991,-0.55],
      [-6.712,-1.547,-0.55],
      [-6.617,-1.493,-0.55],
      [-6.705,-1.325,-0.55],
      [6.894,1.878,17.3],
      [4.899,5.854,17.334],
      [-6.705,-1.325,17.255],
      [-6.617,-1.493,17.254],
      [-6.712,-1.547,17.253],
      [-4.382,-5.991,17.215],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [4,5,0],
      [1,4,0],
      [0,7,6],
      [6,1,0],
      [5,8,0],
      [7,0,8],
      [9,5,4],
      [5,9,8],
      [3,10,4],
      [9,4,10],
      [11,3,2],
      [3,11,10],
      [11,2,1],
      [1,6,11],
      [9,10,11],
      [7,8,9],
      [11,6,9],
      [7,9,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.713,-1.544],[-4.382,-5.988]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.71,0.546],[3.9,5.62,0.546],[6.63,8.35,0.546],[9.36,11.08,0.546],[12.09,13.81,0.546],[14.82,16.55,0.546]],
    depth: 0.41,
    arch: 0,
    crown: 17.19,
    sill: false,
    ledge: 3.23,
  },
  {
    line: [[6.893,1.882],[4.898,5.858]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.73,0.72],[3.92,5.65,0.65],[6.66,8.39,0.65],[9.4,11.14,0.65],[12.15,13.88,0.65],[14.89,16.63,0.65]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-399-amsterdam",
  name: "Marnixstraat 399 (Amsterdam)",
  description: "Marnixstraat 399 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_01885/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004272?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
