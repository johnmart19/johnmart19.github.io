// Positions a person can change without touching the code. They live in layout.json and
// the editor writes them: a part keeps its built-in place, plus the offset saved here.
import layout from './layout.json';

export { layout };
export const tuned = new Map();

const none = { move: [0, 0, 0], turn: [0, 0, 0], size: 1 };

// Set an object to its built-in place plus the saved offset. Turns are in degrees.
export function apply(name) {
  const { object, at, turn, size } = tuned.get(name), t = { ...none, ...layout.parts[name] };
  object.position.set(...at.map((v, i) => v + t.move[i]));
  object.rotation.set(...turn.map((v, i) => v + t.turn[i] * Math.PI / 180));
  object.scale.set(...size.map(v => v * t.size));
}

// Call this once the object has its built-in place.
export function tune(name, object) {
  tuned.set(name, { object, at: object.position.toArray(), turn: object.rotation.toArray().slice(0, 3), size: object.scale.toArray() });
  object.userData.tune = name;
  apply(name);
  return object;
}

// The resting position of a part that the animation moves away and back.
export function home(object) {
  const { at } = tuned.get(object.userData.tune), move = layout.parts[object.userData.tune]?.move ?? none.move;
  return { x: at[0] + move[0], y: at[1] + move[1], z: at[2] + move[2] };
}
