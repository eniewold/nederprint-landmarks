// Tweede Wittenburgerdwarsstraat 6–8 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180575",
  origin: [123240.55,487225.5],
  groundHeight: 44.016,
  groundSamplePoints: [[-5.272,-5.285],[-6.15,-4.41],[-4.394,-6.16],[-6.014,-6.029]],
  groundNapM: 1.026,
  parts: [
  {
    vertices: [
      [2.565,6.082,-0.55],
      [6.078,2.581,-0.55],
      [-2.562,-6.069,-0.55],
      [-6.075,-2.568,-0.55],
      [-1.292,-4.798,-0.55],
      [-4.721,-1.213,-0.55],
      [-4.721,-1.213,3.047],
      [6.078,2.581,8.568],
      [2.565,6.082,8.522],
      [-4.721,-1.213,8.409],
      [-6.075,-2.568,3.034],
      [-2.562,-6.069,3.064],
      [-1.292,-4.798,3.076],
      [-1.292,-4.798,8.453],
    ],
    faces: [
      [5,1,4],
      [4,2,3],
      [1,5,0],
      [4,3,5],
      [0,8,1],
      [7,1,8],
      [6,0,5],
      [6,9,8],
      [0,6,8],
      [10,5,3],
      [5,10,6],
      [10,3,2],
      [2,11,10],
      [4,12,11],
      [11,2,4],
      [9,6,12],
      [12,13,9],
      [1,7,12],
      [12,4,1],
      [13,12,7],
      [10,11,12],
      [12,6,10],
      [8,9,7],
      [13,7,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.077,2.57],[2.565,6.072]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.62,0.539],[3.81,5.32,0.539],[6.33,7.85,0.539]],
    depth: 0.41,
    arch: 0,
    crown: 8.49,
    sill: false,
    ledge: 3.14,
  },
  {
    line: [[-6.075,-2.578],[-2.563,-6.08]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.36,0.539]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "tweede-wittenburgerdwarsstraat-68-amsterdam",
  name: "Tweede Wittenburgerdwarsstraat 6–8 (Amsterdam)",
  description: "Tweede Wittenburgerdwarsstraat 6–8 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_07-14-50_01196/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002603?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
