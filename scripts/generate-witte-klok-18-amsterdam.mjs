// Witte Klok 18 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012132018",
  origin: [115170.35,485990.87],
  groundHeight: 42.17,
  groundSamplePoints: [[1.45,-4.479],[-0.066,-4.966],[2.966,-3.992],[1.771,-5.478]],
  groundNapM: -0.82,
  courts: 0,
  parts: [
  {
    vertices: [
      [4.068,-2.213,-0.55],
      [-1.995,-4.161,-0.55],
      [-4.072,2.223,-0.55],
      [1.989,4.171,-0.55],
      [3.028,0.98,-0.55],
      [-3.032,-0.975,-0.55],
      [-3.032,-0.975,5.217],
      [-1.995,-4.161,2.955],
      [-4.072,2.223,2.929],
      [3.028,0.98,5.215],
      [1.989,4.171,2.932],
      [4.068,-2.213,2.948],
    ],
    faces: [
      [5,3,4],
      [4,0,1],
      [3,5,2],
      [5,4,1],
      [7,5,1],
      [5,7,6],
      [8,2,5],
      [5,6,8],
      [3,10,4],
      [9,4,10],
      [2,8,3],
      [10,3,8],
      [11,1,0],
      [1,11,7],
      [4,9,11],
      [11,0,4],
      [6,9,10],
      [10,8,6],
      [6,7,9],
      [11,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.995,-4.168],[4.069,-2.219]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.62,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "witte-klok-18-amsterdam",
  name: "Witte Klok 18",
  description: "De gevel aan de waterzijde is circa 6,37 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/15/TMX7316010203-001958/pano_0000_000386/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
