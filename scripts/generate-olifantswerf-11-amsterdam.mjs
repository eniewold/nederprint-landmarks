// Olifantswerf 11 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180588",
  origin: [123194.6,487319.26],
  groundHeight: 44.224,
  groundSamplePoints: [[-4.059,4.01],[-3.163,4.917],[-4.955,3.104],[-4.806,4.748]],
  groundNapM: 1.234,
  parts: [
  {
    vertices: [
      [-4.891,1.258,-0.55],
      [-1.307,4.886,-0.55],
      [4.888,-1.239,-0.55],
      [1.304,-4.867,-0.55],
      [-1.307,4.886,13.723],
      [-4.891,1.258,13.709],
      [4.888,-1.239,13.788],
      [1.304,-4.867,13.775],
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
    line: [[1.304,-4.877],[4.887,-1.249]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.25,0.554],[4.44,6.65,0.554],[7.66,9.87,0.554],[10.88,13.1,0.554]],
    depth: 0.41,
    arch: 0,
    crown: 13.74,
    sill: false,
    ledge: 3.77,
  },
  {
    line: [[-1.307,4.875],[-4.891,1.248]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.24,0.554],[4.43,6.62,0.554],[7.63,9.83,0.554],[10.84,13.04,0.554]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "olifantswerf-11-amsterdam",
  name: "Olifantswerf 11 (Amsterdam)",
  description: "Olifantswerf 11 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/03/18/TMX7316010203-002048/pano_0000_000509/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005359?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
