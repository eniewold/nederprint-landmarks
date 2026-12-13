// Tweede Egelantiersdwarsstraat 16 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168853",
  origin: [120604.92,487752.05],
  groundHeight: 43.31,
  groundSamplePoints: [[-0.998,2.987],[0.966,3.641],[-2.961,2.332],[-1.33,3.983]],
  groundNapM: 0.32,
  parts: [
  {
    vertices: [
      [-4.497,0.404,-0.55],
      [3.357,3.023,-0.55],
      [4.495,-0.39,-0.55],
      [-3.367,-2.998,-0.55],
      [-3.966,-1.196,-0.55],
      [3.837,1.582,-0.55],
      [-4.497,0.404,13.216],
      [-3.966,-1.196,15.831],
      [-3.367,-2.998,12.682],
      [3.357,3.023,13.364],
      [3.837,1.582,15.719],
      [4.495,-0.39,12.272],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [6,0,4],
      [4,7,6],
      [8,4,3],
      [4,8,7],
      [0,6,1],
      [9,1,6],
      [1,9,5],
      [10,5,9],
      [11,3,2],
      [3,11,8],
      [5,10,11],
      [11,2,5],
      [6,7,9],
      [10,9,7],
      [8,10,7],
      [10,8,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.493,-0.398],[3.356,3.015]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.23,0.72],[4.42,6.6,0.65],[7.61,9.8,0.65],[10.81,12.99,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 13.63,
    sill: false,
    ledge: 3.75,
    top: {"center":1.8,"width":2.52,"peak":16.02,"eave":13.48,"form":"tuit","depth":0.17},
  },
  {
    line: [[3.356,3.015],[-4.498,0.397]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,2.64,0.619],[3.83,5.47,0.619],[6.48,8.11,0.619],[9.12,10.75,0.619],[11.76,13.4,0.619]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "tweede-egelantiersdwarsstraat-16-amsterdam",
  name: "Tweede Egelantiersdwarsstraat 16 (Amsterdam)",
  description: "Tweede Egelantiersdwarsstraat 16 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track33_Sphere_00007/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002576?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
