// Plantage Parklaan 1 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012247448",
  origin: [122389.49,486615.81],
  groundHeight: 43.777,
  groundSamplePoints: [[-2.244,-3.966],[-3.639,-3.175],[-0.848,-4.757],[-2.761,-4.879]],
  groundNapM: 0.787,
  parts: [
  {
    vertices: [
      [-4.367,-1.195,-0.55],
      [-1.206,4.381,-0.55],
      [3.983,1.439,-0.55],
      [3.942,1.343,-0.55],
      [4.324,1.125,-0.55],
      [1.214,-4.359,-0.55],
      [-1.206,4.381,3.181],
      [-4.367,-1.195,3.215],
      [1.214,-4.359,3.22],
      [4.324,1.125,3.187],
      [3.942,1.343,3.186],
      [3.983,1.439,3.186],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [0,3,5],
      [6,1,0],
      [0,7,6],
      [4,9,5],
      [8,5,9],
      [3,10,4],
      [9,4,10],
      [2,11,10],
      [10,3,2],
      [1,6,2],
      [11,2,6],
      [7,0,5],
      [5,8,7],
      [11,6,10],
      [8,9,10],
      [7,10,6],
      [8,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.213,-4.374],[4.375,1.202]],
    bays: 2,
    margin: 0.42,
    entrance: 0,
    storeys: [[0.84,2.87,0.74,2,0]],
    depth: 0.48,
    bands: [3.37],
    sill: true,
    pilasters: 0,
  },
  {
    line: [[-4.368,-1.209],[1.213,-4.374]],
    bays: 2,
    margin: 0.54,
    entrance: -1,
    storeys: [[0.81,2.87,0.61,2,0]],
    depth: 0.36,
    bands: [3.37],
    sill: false,
    pilasters: 0,
  },
  {
    line: [[4.375,1.202],[-1.207,4.367]],
    bays: 2,
    margin: 0.54,
    entrance: -1,
    storeys: [[0.81,2.87,0.61,2,0]],
    depth: 0.36,
    bands: [3.37],
    sill: false,
    pilasters: 0,
  },
  {
    line: [[-1.207,4.367],[-4.368,-1.209]],
    bays: 2,
    margin: 0.54,
    entrance: -1,
    storeys: [[0.81,2.87,0.61,2,0]],
    depth: 0.36,
    bands: [3.37],
    sill: false,
    pilasters: 0,
  },
];

// De raamassen volgen de huizenrij, met een afzonderlijk geplaatste entree en verdiepinglijsten.
const roof = [
];

await cityBlock(survey, facades, roof, {
  slug: "plantage-parklaan-1-12247448-amsterdam",
  name: "Plantage Parklaan 1 (Amsterdam)",
  description: "De raamassen volgen de huizenrij, met een afzonderlijk geplaatste entree en verdiepinglijsten. Het model heeft 4 uitgewerkte gevelvlakken.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241210_1246_Track25_Sphere_00010/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004541?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
