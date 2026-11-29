// testing/test-rotator-controls.js
//
// Tes kontrol AccountRotator tanpa browser: addAccount, isBusy, dan stop
// yang harus langsung membatalkan _sleep panjang (jeda antar putaran).
//
// Jalankan:
//   node testing/test-rotator-controls.js

import assert from "node:assert/strict";
import { AccountRotator } from "../src/rotation/accountRotator.js";

const rotator = new AccountRotator(["akun-a"], {
  minBatchSize: 1,
  maxBatchSize: 1,
  delayBetweenBatchesMs: 0,
  roundIntervalMs: 0,
});

// addAccount: tolak kosong, dedupe, tambah id baru.
assert.equal(rotator.addAccount(""), false, "id kosong harus ditolak");
assert.equal(rotator.addAccount("   "), false, "id spasi harus ditolak");
assert.equal(rotator.addAccount("akun-a"), false, "duplikat harus ditolak");
assert.equal(rotator.addAccount("akun-b"), true, "id baru harus diterima");
assert.deepEqual(rotator.accountIds, ["akun-a", "akun-b"]);

// isBusy: false sebelum start.
assert.equal(rotator.isBusy(), false, "isBusy harus false sebelum start");

// stop harus membatalkan _sleep panjang, bukan menunggu 60 detik.
const startedAt = Date.now();
const pending = rotator._sleep(60000);
rotator.stop();
await pending;
const elapsed = Date.now() - startedAt;

assert.ok(elapsed < 1000, `stop harus membatalkan _sleep (butuh ${elapsed} ms)`);

console.log("=== rotator controls OK ===");
