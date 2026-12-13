// Pand 12173347 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { rokinBuilding } from "./rokin-zuid.mjs";

const survey = {
  id: "0363100012173347",
  origin: [120616.41,487623.56],
  groundHeight: 43.345,
  groundSamplePoints: [[0.769,-2.09],[0.139,-2.316],[1.399,-1.865],[1.123,-3.079]],
  groundNapM: 0.355,
  parts: [
  {
    vertices: [
      [1.576,-0.36,-0.55],
      [-0.946,-1.263,-0.55],
      [-1.592,0.366,-0.55],
      [0.985,1.288,-0.55],
      [-0.946,-1.263,2.244],
      [1.576,-0.36,2.303],
      [0.985,1.288,2.223],
      [-1.592,0.366,2.163],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

const building = rokinBuilding(survey);
await building.save("pand-12173347-amsterdam", "Pand 12173347 (Amsterdam)", "Pand 12173347 in Amsterdam. Bouwvolume met het gemeten dakprofiel.", ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"]);
