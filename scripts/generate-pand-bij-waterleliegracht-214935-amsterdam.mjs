// Pand bij Waterleliegracht (214935) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012214935",
  origin: [119677.37,488526.48],
  groundHeight: 43.67,
  groundSamplePoints: [[-0.865,3.792],[0.028,3.993],[-1.758,3.591],[-1.096,4.816]],
  groundNapM: 0.68,
  parts: [
  {
    vertices: [
      [3.046,-1.636,-0.55],
      [-2.036,-2.782,-0.55],
      [-2.353,2.074,-0.55],
      [1.218,2.877,-0.55],
      [2.957,-1.416,-0.55],
      [-2.049,-2.598,-0.55],
      [2.957,-1.416,9.195],
      [2.957,-1.416,2.746],
      [-2.049,-2.598,2.753],
      [-2.049,-2.598,9.556],
      [3.046,-1.636,9.195],
      [-2.036,-2.782,9.556],
      [-2.353,2.074,2.662],
      [1.218,2.877,2.657],
    ],
    faces: [
      [1,4,0],
      [4,1,5],
      [4,2,3],
      [2,4,5],
      [8,9,7],
      [6,7,9],
      [7,6,10],
      [0,4,7],
      [7,10,0],
      [8,5,1],
      [8,11,9],
      [11,8,1],
      [12,2,5],
      [5,8,12],
      [2,12,13],
      [13,3,2],
      [3,13,4],
      [7,4,13],
      [11,1,0],
      [0,10,11],
      [12,8,7],
      [7,13,12],
      [6,9,11],
      [11,10,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.217,2.877],[-2.354,2.073]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.99,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-waterleliegracht-214935-amsterdam",
  name: "Pand bij Waterleliegracht (214935)",
  description: "De gevel aan de waterzijde is circa 3,66 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2019/04/17/TMX7316010203-001132/pano_0001_002358/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
