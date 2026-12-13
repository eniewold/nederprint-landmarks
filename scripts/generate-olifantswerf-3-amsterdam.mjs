// Olifantswerf 3 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170389",
  origin: [123223.28,487348.28],
  groundHeight: 44.177,
  groundSamplePoints: [[-4.061,4.011],[-4.957,3.104],[-3.164,4.918],[-4.808,4.749]],
  groundNapM: 1.187,
  parts: [
  {
    vertices: [
      [-4.892,1.258,-0.55],
      [-1.308,4.887,-0.55],
      [4.887,-1.237,-0.55],
      [1.301,-4.866,-0.55],
      [-1.308,4.887,13.792],
      [-4.892,1.258,13.764],
      [4.887,-1.237,13.859],
      [1.301,-4.866,13.831],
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
    line: [[1.301,-4.876],[4.886,-1.248]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.27,0.555],[4.46,6.68,0.555],[7.69,9.92,0.555],[10.93,13.15,0.555]],
    depth: 0.41,
    arch: 0,
    crown: 13.79,
    sill: false,
    ledge: 3.79,
  },
  {
    line: [[-1.308,4.876],[-4.893,1.248]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.25,0.555],[4.44,6.65,0.555],[7.66,9.87,0.555],[10.88,13.09,0.555]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "olifantswerf-3-amsterdam",
  name: "Olifantswerf 3 (Amsterdam)",
  description: "Olifantswerf 3 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/03/18/TMX7316010203-002048/pano_0000_000518/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005359?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
