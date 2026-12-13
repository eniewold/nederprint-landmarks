// Tweede Laurierdwarsstraat 57 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174819",
  origin: [120428.14,487170.54],
  groundHeight: 43.721,
  groundSamplePoints: [[-4.147,-1.732],[-4.66,-0.443],[-3.634,-3.022],[-5.123,-2.12]],
  groundNapM: 0.731,
  parts: [
  {
    vertices: [
      [-3.917,1.332,-0.55],
      [1.865,3.791,-0.55],
      [3.916,-1.364,-0.55],
      [-1.867,-3.825,-0.55],
      [-3.115,1.674,-0.55],
      [-0.631,2.731,-0.55],
      [-0.393,-3.198,-0.55],
      [-0.631,2.731,9.898],
      [-3.115,1.674,10.261],
      [-3.115,1.674,11.018],
      [-2.46,1.264,11.79],
      [3.916,-1.364,12.17],
      [1.865,3.791,12.109],
      [-3.917,1.332,9.532],
      [-1.867,-3.825,9.472],
      [-0.393,-3.198,12.199],
      [-0.631,2.731,12.126],
      [-1.035,1.633,12.141],
      [-2.209,1.204,12.148],
    ],
    faces: [
      [2,5,1],
      [5,2,6],
      [4,3,0],
      [6,4,5],
      [3,4,6],
      [4,8,7],
      [7,5,4],
      [9,10,8],
      [1,12,2],
      [11,2,12],
      [14,0,3],
      [0,14,13],
      [14,3,6],
      [6,15,14],
      [11,6,2],
      [6,11,15],
      [7,16,12],
      [1,5,7],
      [7,12,1],
      [16,7,17],
      [0,13,4],
      [8,4,13],
      [9,8,13],
      [11,12,17],
      [18,15,17],
      [16,17,12],
      [11,17,15],
      [10,18,17],
      [7,8,10],
      [10,17,7],
      [15,13,14],
      [10,15,18],
      [13,10,9],
      [13,15,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.918,1.345],[-1.867,-3.812]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.74,0.597],[4.82,6.82,0.58],[7.72,9.71,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 10.35,
    sill: true,
    ledge: 4.26,
  },
];

await canalBuilding(survey, facades, {
  slug: "tweede-laurierdwarsstraat-57-amsterdam",
  name: "Tweede Laurierdwarsstraat 57 (Amsterdam)",
  description: "Tweede Laurierdwarsstraat 57 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241216_0911_Track21_Sphere_00046/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002585?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
