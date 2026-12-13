// Louise Wentstraat 43–61 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012170400",
  origin: [123317.28,486457.1],
  groundHeight: 44.413,
  groundSamplePoints: [[-6.483,6.525],[-5.033,7.966],[-7.933,5.084],[-7.223,7.27]],
  groundNapM: 1.423,
  parts: [
  {
    vertices: [
      [-8.434,2.685,-0.55],
      [-2.635,8.448,-0.55],
      [8.434,-2.693,-0.55],
      [2.637,-8.458,-0.55],
      [-2.865,-2.921,-0.55],
      [2.933,2.843,-0.55],
      [-8.434,2.685,13.419],
      [-2.865,-2.921,18.906],
      [2.637,-8.458,13.636],
      [-2.635,8.448,13.375],
      [8.434,-2.693,13.592],
      [2.933,2.843,18.862],
      [3.747,-3.52,15.915],
      [3.747,-3.52,15.449],
      [4.408,-4.857,14.497],
      [4.408,-4.857,15.916],
      [5.244,-3.293,15.77],
      [5.244,-3.293,14.839],
      [5.216,-4.598,14.232],
      [5.216,-4.598,15.832],
      [5.26,-4.157,14.421],
      [5.26,-4.157,15.808],
      [5.593,-3.87,14.397],
      [5.593,-3.87,15.765],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [6,0,4],
      [4,7,6],
      [8,4,3],
      [4,8,7],
      [0,6,9],
      [9,1,0],
      [10,3,2],
      [3,10,8],
      [1,9,5],
      [11,5,9],
      [5,11,10],
      [10,2,5],
      [15,13,14],
      [13,15,12],
      [13,12,16],
      [16,17,13],
      [19,14,18],
      [14,19,15],
      [20,21,19],
      [19,18,20],
      [23,20,22],
      [20,23,21],
      [17,16,23],
      [23,22,17],
      [6,7,11],
      [11,9,6],
      [11,7,13],
      [22,20,18],
      [11,13,17],
      [8,13,7],
      [11,17,10],
      [14,13,8],
      [22,10,17],
      [18,14,8],
      [10,22,18],
      [18,8,10],
      [15,19,21],
      [16,12,21],
      [21,23,16],
      [15,21,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.635,8.448],[-8.434,2.685]],
    bays: 3,
    margin: 0.42,
    entrance: 1,
    storeys: [[0.81,4.2,0.57,3,0.52],[5.22,8.63,0.57,3,0],[9.65,12.84,0.57,3,0]],
    depth: 0.48,
    bands: [4.88,13.38],
    sill: true,
    pilasters: 0,
  },
  {
    line: [[2.637,-8.458],[8.434,-2.693]],
    bays: 3,
    margin: 0.42,
    entrance: 1,
    storeys: [[0.81,4.2,0.57,3,0.52],[5.22,8.63,0.57,3,0],[9.65,12.84,0.57,3,0]],
    depth: 0.48,
    bands: [4.88,13.38],
    sill: true,
    pilasters: 0,
  },
];

// De vensterindeling van de voormalige Oranje-Nassaukazerne loopt over de perceelgrenzen door. De gevels aan de Sarphatistraat en de Louise Wentstraat hebben drie lagen met hoge vensters.
const roof = [
];

await cityBlock(survey, facades, roof, {
  slug: "louise-wentstraat-4361-amsterdam",
  name: "Louise Wentstraat 43–61",
  description: "De vensterindeling van de voormalige Oranje-Nassaukazerne loopt over de perceelgrenzen door. De gevels aan de Sarphatistraat en de Louise Wentstraat hebben drie lagen met hoge vensters. Het model heeft 2 uitgewerkte gevelvlakken.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_10-17-35_00491/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_10-17-35_00487/equirectangular/panorama_4000.jpg","https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_10-17-35_00494/equirectangular/panorama_4000.jpg","https://www.amsterdam-monumentenstad.nl/database/grachtenboek_objecten.php?id=5868"],
});
