// Amstel 298 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012183017",
  origin: [121993.53,486140.61],
  groundHeight: 43.682,
  groundSamplePoints: [[-2.954,0.295],[2.315,1.862]],
  groundNapM: 0.692,
  parts: [
  {
    vertices: [
      [-1.983,1.762,-0.55],
      [0.7,2.559,-0.55],
      [1.985,-1.763,-0.55],
      [-0.696,-2.56,-0.55],
      [1.985,-1.763,3.203],
      [0.7,2.559,3.182],
      [-0.696,-2.56,3.112],
      [-1.983,1.762,3.091],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [1,5,2],
      [4,2,5],
      [6,3,2],
      [2,4,6],
      [7,0,3],
      [3,6,7],
      [0,7,1],
      [5,1,7],
      [6,4,5],
      [5,7,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.7,2.558],[-1.982,1.76]],
    margin: 0.22,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.44,0.72]],
    depth: 0.36,
    arch: 0.35,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[1.986,-1.764],[0.7,2.558]],
    margin: 0.36,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.5,0.58]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "amstel-298-amsterdam",
  name: "Amstel 298",
  description: "De gevel aan de waterzijde is circa 2,8 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/26/TMX7316010203-001984/pano_0000_000432/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
