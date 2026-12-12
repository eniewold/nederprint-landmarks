// Witte Klok 13 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012148773",
  origin: [115139.92,485981.09],
  groundHeight: 42.191,
  groundSamplePoints: [[1.434,-4.482],[-0.107,-4.977],[2.975,-3.986],[1.755,-5.481]],
  groundNapM: -0.799,
  courts: 0,
  parts: [
  {
    vertices: [
      [-4.121,2.205,-0.55],
      [2.064,4.194,-0.55],
      [4.103,-2.2,-0.55],
      [-2.061,-4.18,-0.55],
      [3.084,0.996,-0.55],
      [-3.097,-0.971,-0.55],
      [2.064,4.194,2.911],
      [-4.121,2.205,2.898],
      [-3.097,-0.971,5.179],
      [3.084,0.996,5.205],
      [-2.061,-4.18,2.928],
      [4.103,-2.2,2.967],
    ],
    faces: [
      [5,1,4],
      [4,2,3],
      [1,5,0],
      [5,4,3],
      [0,7,1],
      [6,1,7],
      [7,0,5],
      [5,8,7],
      [1,6,4],
      [9,4,6],
      [10,5,3],
      [5,10,8],
      [10,3,2],
      [2,11,10],
      [4,9,11],
      [11,2,4],
      [7,8,6],
      [9,6,8],
      [8,10,9],
      [11,9,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.061,-4.187],[4.103,-2.206]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.6,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "witte-klok-13-amsterdam",
  name: "Witte Klok 13",
  description: "De gevel aan de waterzijde is circa 6,47 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/15/TMX7316010203-001958/pano_0000_000385/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
