// Pand bij Waterleliegracht (214937) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012214937",
  origin: [119684.4,488528.06],
  groundHeight: 43.616,
  groundSamplePoints: [[-0.855,3.799],[-1.747,3.598],[0.036,4.0],[-1.086,4.823]],
  groundNapM: 0.626,
  parts: [
  {
    vertices: [
      [3.05,-1.633,-0.55],
      [-2.042,-2.781,-0.55],
      [-2.342,2.081,-0.55],
      [1.225,2.883,-0.55],
      [2.986,-1.476,-0.55],
      [-2.07,-2.331,-0.55],
      [2.986,-1.476,9.344],
      [2.986,-1.476,2.783],
      [-2.07,-2.331,2.83],
      [-2.07,-2.331,8.262],
      [1.225,2.883,2.695],
      [-2.042,-2.781,6.776],
      [-2.342,2.081,2.733],
      [3.05,-1.633,9.344],
    ],
    faces: [
      [4,0,1],
      [3,5,2],
      [5,3,4],
      [5,4,1],
      [8,9,6],
      [6,7,8],
      [3,10,4],
      [7,4,10],
      [8,5,1],
      [8,11,9],
      [11,8,1],
      [12,2,5],
      [5,8,12],
      [2,12,10],
      [10,3,2],
      [11,1,0],
      [0,13,11],
      [7,6,13],
      [0,4,7],
      [7,13,0],
      [8,7,10],
      [10,12,8],
      [9,11,6],
      [13,6,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.225,2.884],[-2.342,2.08]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.03,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-waterleliegracht-214937-amsterdam",
  name: "Pand bij Waterleliegracht (214937)",
  description: "De gevel aan de waterzijde is circa 3,66 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2019/04/17/TMX7316010203-001132/pano_0001_002358/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
