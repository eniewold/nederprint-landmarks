// Barndesteeg 1 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178802",
  origin: [121714.14,487298.45],
  groundHeight: 43.688,
  groundSamplePoints: [[-1.705,-2.996],[-0.685,-3.583],[-2.725,-2.408],[-2.229,-3.906]],
  groundNapM: 0.698,
  parts: [
  {
    vertices: [
      [1.01,-3.002,-0.55],
      [-3.07,-0.652,-0.55],
      [-0.976,3.024,-0.55],
      [3.07,0.615,-0.55],
      [2.127,-1.04,-0.55],
      [-1.917,1.372,-0.55],
      [-1.917,1.372,15.409],
      [-3.07,-0.652,11.693],
      [-0.976,3.024,12.123],
      [2.127,-1.04,15.38],
      [3.07,0.615,12.087],
      [1.01,-3.002,11.779],
    ],
    faces: [
      [5,3,4],
      [4,0,1],
      [3,5,2],
      [4,1,5],
      [7,5,1],
      [5,7,6],
      [8,2,5],
      [5,6,8],
      [3,10,4],
      [9,4,10],
      [2,8,10],
      [10,3,2],
      [7,1,0],
      [0,11,7],
      [4,9,11],
      [11,0,4],
      [6,9,8],
      [10,8,9],
      [11,9,6],
      [6,7,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.071,-0.651],[1.009,-3.001]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.38,0.509],[4.46,6.33,0.509],[7.23,9.1,0.509],[10.0,11.88,0.509]],
    depth: 0.41,
    arch: 0.35,
    crown: 12.52,
    sill: true,
    ledge: 3.9,
  },
];

await canalBuilding(survey, facades, {
  slug: "barndesteeg-1-amsterdam",
  name: "Barndesteeg 1 (Amsterdam)",
  description: "Barndesteeg 1 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2020/04/21/TMX7316010203-001662/pano_0000_000276/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002478?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
