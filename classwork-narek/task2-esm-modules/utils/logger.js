export let count = 0;

export default function log(message) {
  console.log(`[log #${++count}] ${message}`);
}
