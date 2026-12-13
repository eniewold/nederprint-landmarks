// Nieuwe Nieuwstraat 19 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179273",
  origin: [121371.59,487601.05],
  groundHeight: 44.096,
  groundSamplePoints: [[4.27,0.235],[4.088,2.57],[4.452,-2.099],[5.317,0.317]],
  groundNapM: 1.106,
  parts: [
  {
    vertices: [
      [3.289,-4.553,-0.55],
      [-2.332,-5.247,-0.55],
      [-3.36,4.827,-0.55],
      [2.56,4.785,-0.55],
      [-0.118,4.805,-0.55],
      [0.762,-4.864,-0.55],
      [2.56,4.785,10.803],
      [-0.118,4.805,15.07],
      [-3.36,4.827,10.076],
      [-2.332,-5.247,10.167],
      [3.289,-4.553,10.922],
      [0.762,-4.864,14.992],
    ],
    faces: [
      [1,2,4],
      [5,3,0],
      [5,1,4],
      [3,5,4],
      [4,7,6],
      [6,3,4],
      [8,2,1],
      [1,9,8],
      [2,8,4],
      [7,4,8],
      [3,6,0],
      [10,0,6],
      [10,5,0],
      [5,10,11],
      [9,1,5],
      [5,11,9],
      [6,7,10],
      [11,10,7],
      [8,11,7],
      [11,8,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.56,4.8],[-3.361,4.84]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.73,0.627],[3.92,5.61,0.627],[6.62,8.32,0.627],[9.33,11.02,0.627]],
    depth: 0.41,
    arch: 0,
    crown: 11.66,
    sill: false,
    ledge: 3.25,
    top: {"center":2.96,"width":4.84,"peak":14.74,"eave":11.51,"form":"tuit","depth":0.17},
  },
  {
    line: [[-2.332,-5.233],[3.288,-4.539]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.75,0.607],[3.94,5.65,0.607],[6.66,8.37,0.607],[9.38,11.1,0.607]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-nieuwstraat-19-amsterdam",
  name: "Nieuwe Nieuwstraat 19 (Amsterdam)",
  description: "Nieuwe Nieuwstraat 19 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250120_0926_Track01_Sphere_00085/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003916?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
