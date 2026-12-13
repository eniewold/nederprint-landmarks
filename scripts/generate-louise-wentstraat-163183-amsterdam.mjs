// Louise Wentstraat 163–183 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { cityBlock } from "./centrumgevels.mjs";

const survey = {
  id: "0363100012181497",
  origin: [123392.85,486532.13],
  groundHeight: 44.561,
  groundSamplePoints: [[-6.477,6.533],[-7.974,5.05],[-4.98,8.017],[-7.216,7.279]],
  groundNapM: 1.571,
  parts: [
  {
    vertices: [
      [8.523,-2.614,-0.55],
      [2.532,-8.55,-0.55],
      [-8.524,2.606,-0.55],
      [-2.536,8.539,-0.55],
      [-2.951,-3.017,-0.55],
      [3.04,2.915,-0.55],
      [3.04,2.915,18.596],
      [-2.536,8.539,13.122],
      [-8.524,2.606,13.13],
      [-2.951,-3.017,18.602],
      [2.532,-8.55,13.225],
      [8.523,-2.614,13.221],
      [5.226,-3.54,15.633],
      [5.226,-3.54,14.37],
      [4.021,-2.927,15.256],
      [4.021,-2.927,15.629],
      [4.189,-5.146,15.511],
      [4.189,-5.146,14.087],
      [3.045,-5.13,15.475],
      [3.045,-5.13,14.651],
    ],
    faces: [
      [4,2,3],
      [5,0,1],
      [5,4,3],
      [4,5,1],
      [3,7,5],
      [6,5,7],
      [8,2,4],
      [4,9,8],
      [2,8,7],
      [7,3,2],
      [11,1,0],
      [1,11,10],
      [14,15,12],
      [12,13,14],
      [13,12,16],
      [16,17,13],
      [5,6,11],
      [11,0,5],
      [10,4,1],
      [4,10,9],
      [16,19,17],
      [19,16,18],
      [18,14,19],
      [14,18,15],
      [19,14,9],
      [6,9,14],
      [6,14,11],
      [10,19,9],
      [13,11,14],
      [17,19,10],
      [11,13,17],
      [17,10,11],
      [7,8,9],
      [9,6,7],
      [16,12,15],
      [15,18,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.532,-8.55],[8.523,-2.614]],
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
    line: [[-2.536,8.539],[-8.524,2.606]],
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
  slug: "louise-wentstraat-163183-amsterdam",
  name: "Louise Wentstraat 163–183 (Amsterdam)",
  description: "De vensterindeling van de voormalige Oranje-Nassaukazerne loopt over de perceelgrenzen door. De gevels aan de Sarphatistraat en de Louise Wentstraat hebben drie lagen met hoge vensters. Het model heeft 2 uitgewerkte gevelvlakken.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_09-55-15_00455/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000001559?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_10-17-35_00509/equirectangular/panorama_4000.jpg","https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_10-17-35_00515/equirectangular/panorama_4000.jpg","https://www.amsterdam-monumentenstad.nl/database/grachtenboek_objecten.php?id=5868"],
});
