// Johan Coltermanpad 1 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012239341",
  origin: [115421.18,488176.98],
  groundHeight: 42.304,
  groundSamplePoints: [[-0.099,4.611],[1.363,4.641],[-1.561,4.581],[-0.121,5.66]],
  groundNapM: -0.686,
  parts: [
  {
    vertices: [
      [2.991,-3.196,-0.55],
      [-2.855,-3.317,-0.55],
      [-2.992,3.205,-0.55],
      [2.855,3.325,-0.55],
      [-2.855,-3.317,2.448],
      [2.991,-3.196,2.45],
      [2.855,3.325,2.901],
      [-2.992,3.205,2.898],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.852,3.321],[-2.995,3.201]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.2,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "johan-coltermanpad-1-amsterdam",
  name: "Johan Coltermanpad 1",
  description: "De gevel aan de waterzijde is circa 5,85 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2020/08/20/TMX7316010203-001883/pano_0001_003843/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
