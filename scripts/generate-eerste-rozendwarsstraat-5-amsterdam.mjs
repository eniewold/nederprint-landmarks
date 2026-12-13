// Eerste Rozendwarsstraat 5 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170094",
  origin: [120492.87,487356.69],
  groundHeight: 43.509,
  groundSamplePoints: [[-3.882,-1.604],[-4.272,-0.693],[-3.492,-2.514],[-4.847,-2.017]],
  groundNapM: 0.519,
  parts: [
  {
    vertices: [
      [-3.335,0.77,-0.55],
      [1.876,2.888,-0.55],
      [3.414,-0.79,-0.55],
      [-1.861,-2.905,-0.55],
      [-2.054,-2.432,-0.55],
      [-3.319,0.407,-0.55],
      [-3.202,0.455,-0.55],
      [-1.972,-2.631,-0.55],
      [3.048,0.085,-0.55],
      [-1.861,-2.905,11.233],
      [3.414,-0.79,11.153],
      [-3.319,0.407,8.714],
      [-2.054,-2.432,8.748],
      [-3.202,0.455,8.714],
      [-3.335,0.77,8.71],
      [1.876,2.888,8.685],
      [-1.972,-2.631,11.219],
      [-1.972,-2.631,8.751],
      [3.048,0.085,8.718],
      [3.048,0.085,11.11],
    ],
    faces: [
      [4,5,6],
      [6,0,1],
      [7,2,3],
      [8,4,6],
      [6,1,8],
      [4,2,7],
      [2,4,8],
      [10,3,2],
      [3,10,9],
      [11,5,4],
      [4,12,11],
      [5,11,13],
      [13,6,5],
      [14,0,6],
      [6,13,14],
      [0,14,15],
      [15,1,0],
      [17,7,3],
      [17,9,16],
      [9,17,3],
      [18,19,10],
      [2,8,18],
      [18,10,2],
      [1,15,8],
      [18,8,15],
      [17,16,19],
      [19,18,17],
      [12,4,7],
      [7,17,12],
      [9,10,16],
      [19,16,10],
      [13,11,12],
      [15,14,13],
      [17,18,12],
      [13,12,18],
      [15,13,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.422,0.749],[-1.861,-2.892]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.68,0.72],[3.87,5.45,0.65],[6.46,8.04,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 8.68,
    sill: false,
    ledge: 3.2,
  },
];

await canalBuilding(survey, facades, {
  slug: "eerste-rozendwarsstraat-5-amsterdam",
  name: "Eerste Rozendwarsstraat 5 (Amsterdam)",
  description: "Eerste Rozendwarsstraat 5 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241217_0841_Track23_Sphere_00022/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002558?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
