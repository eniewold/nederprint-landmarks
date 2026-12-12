// Een verticale ribbe met vier aangrenzende vlakken in de 3DBAG-bron
// zou bij export naar STL twee dakdelen langs één lijn laten raken.
// Een lokaal aansluitstuk met schuine voet verbindt de dakvlakken.
import { Manifold, hull, union, rect, ring3 } from "./efteling-kit.mjs";

export function closeRoofContacts(survey, additions = []) {
  const parts = survey.parts.map(({ vertices, faces }) => {
    const edges = new Map();
    for (const tri of faces) {
      tri.forEach((v, i) => {
        const w = tri[(i + 1) % 3];
        const key = v < w ? [v, w].join() : [w, v].join();
        edges.set(key, (edges.get(key) ?? 0) + 1);
      });
    }
    const body = new Manifold({
      numProp: 3,
      vertProperties: Float32Array.from(vertices.flat()),
      triVerts: Uint32Array.from(faces.flat()),
    });
    const blocks = [body, ...additions];
    for (const [edge, count] of edges) {
      if (count < 4) continue;
      const [a, b] = edge.split(",").map((k) => vertices[Number(k)]);
      const [x, y] = a;
      const low = Math.min(a[2], b[2]);
      const high = Math.max(a[2], b[2]);
      const collar = rect(x - 0.53, y - 0.53, x + 0.53, y + 0.53);
      blocks.push(hull([[x, y, low - 1.1], ...ring3(collar, low), ...ring3(collar, high + 0.01)]));
    }
    const mesh = union(blocks).getMesh();
    const triples = (arr) => Array.from({ length: arr.length / 3 }, (_, i) =>
      Array.from(arr.subarray(i * 3, i * 3 + 3)));
    return { vertices: triples(mesh.vertProperties), faces: triples(mesh.triVerts) };
  });
  return { ...survey, parts };
}

// Ondiepe vensterstroken. Houd bij de hoeken materiaal tussen de ramen
// aan twee kanten van eenzelfde gevelpenant.
export function windows(face, count, levels, fraction, arch = 0, depth = 0.32) {
  const pitch = face.width / count;
  for (let j = 0; j < count; j++) {
    for (const [low, high] of levels) {
      face.opening((j + 0.5) * pitch, Math.min(pitch - 1.08, pitch * fraction), low, high, depth, arch);
    }
  }
}
