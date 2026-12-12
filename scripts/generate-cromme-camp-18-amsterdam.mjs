// Cromme Camp 18 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012095402",
  origin: [115078.02,485961.21],
  groundHeight: 42.359,
  groundSamplePoints: [[1.45,-4.473],[2.965,-3.987],[-0.065,-4.96],[1.771,-5.473]],
  groundNapM: -0.631,
  parts: [
  {
    vertices: [
      [4.069,-2.209,-0.55],
      [-1.992,-4.154,-0.55],
      [-4.072,2.222,-0.55],
      [1.989,4.171,-0.55],
      [3.036,0.961,-0.55],
      [-3.023,-0.993,-0.55],
      [-3.023,-0.993,5.035],
      [-1.992,-4.154,2.777],
      [-4.072,2.222,2.772],
      [3.036,0.961,5.022],
      [1.989,4.171,2.763],
      [4.069,-2.209,2.757],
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
    line: [[-1.993,-4.161],[4.068,-2.215]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.44,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "cromme-camp-18-amsterdam",
  name: "Cromme Camp 18",
  description: "De gevel aan de waterzijde is circa 6,37 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_23_10_57_25_00975/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
