// Reguliersdwarsstraat 51 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175555",
  origin: [121222.15,486618.99],
  groundHeight: 43.752,
  groundSamplePoints: [[-0.935,-4.275],[-2.006,-4.025],[0.136,-4.524],[-1.173,-5.297]],
  groundNapM: 0.762,
  parts: [
  {
    vertices: [
      [1.514,-3.454,-0.55],
      [-2.769,-2.455,-0.55],
      [-1.521,3.465,-0.55],
      [2.763,2.465,-0.55],
      [0.422,3.01,-0.55],
      [-0.85,-2.903,-0.55],
      [0.422,3.01,10.677],
      [-1.521,3.465,7.884],
      [2.763,2.465,7.392],
      [-2.769,-2.455,7.907],
      [-0.85,-2.903,10.666],
      [1.514,-3.454,7.347],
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
      [3,8,11],
      [11,0,3],
      [7,2,1],
      [1,9,7],
      [11,5,0],
      [5,11,10],
      [6,9,10],
      [9,6,7],
      [8,6,10],
      [10,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.77,-2.461],[1.513,-3.459]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.59,0.72],[5.67,7.94,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 8.58,
    sill: true,
    ledge: 5.11,
  },
  {
    line: [[-1.522,3.458],[-2.77,-2.461]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.59,0.636],[5.67,7.95,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "reguliersdwarsstraat-51-amsterdam",
  name: "Reguliersdwarsstraat 51 (Amsterdam)",
  description: "Reguliersdwarsstraat 51 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/04/25/TMX7316010203-002542/pano_0002_000044/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004628?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
