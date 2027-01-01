// BloodBank landing page: thin glue around the Blood WebAssembly module (wasm.js).
// The demos and the hero cells are computed by the Blood code in web/wasm; this file
// only moves bytes in and out and paints the canvas.
(function () {
  "use strict";

  var wasmReady = null;

  function loadWasm() {
    if (wasmReady) return wasmReady;
    wasmReady = new Promise(function (resolve, reject) {
      try {
        var b64 = window.BLOODBANK_WASM_B64;
        if (!b64) throw new Error("wasm.js did not load");
        var bin = atob(b64);
        var bytes = new Uint8Array(bin.length);
        for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        WebAssembly.instantiate(bytes, {}).then(function (r) {
          var ex = r.instance.exports;
          if (ex.__wasm_call_ctors) ex.__wasm_call_ctors();
          resolve(ex);
        }, reject);
      } catch (e) {
        reject(e);
      }
    });
    return wasmReady;
  }

  var enc = new TextEncoder();
  var dec = new TextDecoder();

  // Call a Blood export that takes one input slice and writes into one output slice.
  // The export returns the number of bytes it wrote.
  function callText(ex, name, text, outCap) {
    var input = enc.encode(text);
    var inPtr = ex.blood_alloc(Math.max(input.length, 1), 1) >>> 0;
    var outPtr = ex.blood_alloc(outCap, 1) >>> 0;
    try {
      new Uint8Array(ex.memory.buffer, inPtr, input.length).set(input);
      var n = ex[name](inPtr, input.length, outPtr, outCap);
      return dec.decode(new Uint8Array(ex.memory.buffer, outPtr, n));
    } finally {
      ex.blood_free(inPtr, Math.max(input.length, 1));
      ex.blood_free(outPtr, outCap);
    }
  }

  // ---------- brief demo ----------

  var PRESETS = {
    cargo: [
      "   Compiling invoice-tool v0.4.0 (/home/ada/invoice-tool)",
      "    Finished `test` profile [unoptimized + debuginfo] target(s) in 2.14s",
      "     Running unittests src/lib.rs (target/debug/deps/invoice_tool-3f9a1c2e)",
      "",
      "running 14 tests",
      "test tax::tests::rounds_half_a_cent_up ... FAILED",
      "test tax::tests::zero_rate ... ok",
      "test tax::tests::small_amounts ... ok",
      "test tax::tests::negative_amount ... FAILED",
      "test totals::tests::sums_lines ... ok",
      "test totals::tests::empty_cart ... ok",
      "test totals::tests::currency_rounding ... ok",
      "test totals::tests::discount ... ok",
      "test letters::tests::english ... ok",
      "test letters::tests::german ... ok",
      "test letters::tests::arabic ... ok",
      "test letters::tests::long_address ... ok",
      "test csv::tests::reads_header ... ok",
      "test csv::tests::quoted_commas ... ok",
      "",
      "failures:",
      "",
      "---- tax::tests::rounds_half_a_cent_up stdout ----",
      "thread 'tax::tests::rounds_half_a_cent_up' panicked at src/tax.rs:41:9:",
      "assertion `left == right` failed",
      "  left: 0.60",
      " right: 0.61",
      "note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace",
      "",
      "---- tax::tests::negative_amount stdout ----",
      "thread 'tax::tests::negative_amount' panicked at src/tax.rs:58:9:",
      "assertion `left == right` failed",
      "  left: -0.61",
      " right: -0.60",
      "",
      "failures:",
      "    tax::tests::rounds_half_a_cent_up",
      "    tax::tests::negative_amount",
      "",
      "test result: FAILED. 12 passed; 2 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.01s",
      "",
      "error: test failed, to rerun pass `--lib`"
    ].join("\n"),
    pytest: [
      "============================= test session starts ==============================",
      "platform linux -- Python 3.13.1, pytest-8.3.4, pluggy-1.5.0 -- /usr/bin/python3",
      "rootdir: /home/ada/invoice-tool",
      "collected 8 items",
      "",
      "tests/test_invoice.py::test_small_amount PASSED                        [ 12%]",
      "tests/test_invoice.py::test_zero_rate PASSED                           [ 25%]",
      "tests/test_invoice.py::test_rounds_half_a_cent_up FAILED               [ 37%]",
      "tests/test_invoice.py::test_negative_amount FAILED                     [ 50%]",
      "tests/test_invoice.py::test_currency_rounding PASSED                   [ 62%]",
      "tests/test_invoice.py::test_discount PASSED                            [ 75%]",
      "tests/test_invoice.py::test_letter_german PASSED                       [ 87%]",
      "tests/test_invoice.py::test_csv_header PASSED                          [100%]",
      "",
      "=================================== FAILURES ===================================",
      "_______________________ test_rounds_half_a_cent_up _______________________",
      "",
      "    def test_rounds_half_a_cent_up():",
      ">       assert tax(Decimal(\"0.50\"), Decimal(\"0.21\")) == Decimal(\"0.11\")",
      "E       AssertionError: assert Decimal('0.10') == Decimal('0.11')",
      "E        +  where Decimal('0.10') = tax(Decimal('0.50'), Decimal('0.21'))",
      "",
      "tests/test_invoice.py:41: AssertionError",
      "________________________ test_negative_amount ________________________",
      "",
      "    def test_negative_amount():",
      ">       assert tax(Decimal(\"-0.50\"), Decimal(\"0.21\")) == Decimal(\"-0.11\")",
      "E       AssertionError: assert Decimal('-0.10') == Decimal('-0.11')",
      "",
      "tests/test_invoice.py:58: AssertionError",
      "=========================== short test summary info ============================",
      "FAILED tests/test_invoice.py::test_rounds_half_a_cent_up - AssertionError: ...",
      "FAILED tests/test_invoice.py::test_negative_amount - AssertionError: assert...",
      "========================= 2 failed, 6 passed in 0.08s ========================="
    ].join("\n"),
    log: [
      "2027-01-01T09:12:41Z INFO  server::boot   listening on 127.0.0.1:8080",
      "2027-01-01T09:12:41Z INFO  server::boot   workers: 4",
      "2027-01-01T09:12:42Z INFO  http::request GET /health 200 2ms",
      "2027-01-01T09:12:42Z INFO  http::request GET /invoices 200 14ms",
      "2027-01-01T09:12:43Z INFO  http::request POST /invoices 201 21ms",
      "2027-01-01T09:12:44Z INFO  http::request GET /invoices/1042 200 6ms",
      "2027-01-01T09:12:44Z INFO  http::request GET /invoices/1043 200 7ms",
      "2027-01-01T09:12:45Z INFO  http::request GET /invoices/1044 200 8ms",
      "2027-01-01T09:12:45Z INFO  http::request GET /invoices/1045 200 9ms",
      "2027-01-01T09:12:46Z INFO  http::request GET /invoices/1046 200 6ms",
      "2027-01-01T09:12:46Z INFO  http::request GET /invoices/1047 200 7ms",
      "2027-01-01T09:12:47Z INFO  http::request GET /invoices/1048 200 8ms",
      "2027-01-01T09:12:47Z INFO  http::request POST /invoices/1048/send 202 33ms",
      "2027-01-01T09:12:48Z INFO  http::request GET /invoices/1049 200 7ms",
      "2027-01-01T09:12:48Z WARN  db::pool       connection slow: 812ms",
      "2027-01-01T09:12:49Z INFO  http::request GET /invoices/1050 200 9ms",
      "2027-01-01T09:12:49Z INFO  http::request GET /invoices/1051 200 6ms",
      "2027-01-01T09:12:50Z ERROR http::request GET /invoices/1052 500 4ms",
      "2027-01-01T09:12:50Z ERROR db::query      column \"currency\" does not exist",
      "2027-01-01T09:12:50Z ERROR http::request GET /invoices/1052 500 4ms",
      "2027-01-01T09:12:50Z ERROR db::query      column \"currency\" does not exist",
      "2027-01-01T09:12:51Z INFO  http::request GET /invoices/1053 200 7ms",
      "2027-01-01T09:12:51Z INFO  http::request GET /invoices/1054 200 8ms",
      "2027-01-01T09:12:52Z INFO  http::request GET /invoices/1055 200 6ms",
      "2027-01-01T09:12:52Z WARN  db::pool       connection slow: 944ms",
      "2027-01-01T09:12:53Z INFO  http::request GET /invoices/1056 200 9ms",
      "2027-01-01T09:12:53Z INFO  http::request GET /invoices/1057 200 6ms",
      "2027-01-01T09:12:54Z ERROR db::query      column \"currency\" does not exist",
      "2027-01-01T09:12:54Z ERROR http::request GET /invoices/1058 500 4ms",
      "2027-01-01T09:12:55Z INFO  http::request GET /invoices/1059 200 7ms",
      "2027-01-01T09:12:55Z INFO  http::request GET /invoices/1060 200 8ms",
      "2027-01-01T09:12:56Z INFO  server::shutdown received SIGTERM, draining",
      "2027-01-01T09:12:56Z INFO  server::shutdown done"
    ].join("\n")
  };

  function setupBrief() {
    var input = document.getElementById("brief-input");
    var preset = document.getElementById("brief-preset");
    var run = document.getElementById("brief-run");
    var out = document.getElementById("brief-output");
    var stats = document.getElementById("brief-stats");
    if (!input || !preset || !run || !out || !stats) return;

    var lastLen = 0;
    function apply() {
      var text = input.value;
      lastLen = text.length;
      loadWasm().then(function (ex) {
        var res = callText(ex, "bb_brief", text, 1 << 20);
        var nl = res.indexOf("\n");
        var changed = res.slice(0, nl) === "1";
        var nl2 = res.indexOf("\n", nl + 1);
        var counts = res.slice(nl + 1, nl2).split(" ");
        var body = res.slice(nl2 + 1);
        out.textContent = body;
        stats.textContent = changed
          ? "before " + counts[1] + " lines → after " + counts[0] + " lines"
          : counts[1] + " lines, short enough: stays as it is";
      }).catch(function () {
        out.textContent = "The WebAssembly module could not be loaded in this browser.";
      });
    }

    function usePreset() {
      input.value = PRESETS[preset.value] || "";
      apply();
    }
    preset.addEventListener("change", usePreset);
    run.addEventListener("click", apply);
    var timer = 0;
    input.addEventListener("input", function () {
      clearTimeout(timer);
      timer = setTimeout(apply, 250);
    });
    usePreset();
  }

  // ---------- sandbox rules demo ----------

  var VERDICTS = {
    "0": { key: "allow", label: "allowed" },
    "1": { key: "ask", label: "asks first" },
    "2": { key: "deny", label: "denied" }
  };

  function setupCage() {
    var input = document.getElementById("cage-input");
    var run = document.getElementById("cage-run");
    var box = document.getElementById("cage-verdict");
    var chips = document.getElementById("cage-chips");
    if (!input || !run || !box) return;
    var badge = box.querySelector(".verdict-badge");
    var reason = box.querySelector(".verdict-reason");

    function apply() {
      loadWasm().then(function (ex) {
        var res = callText(ex, "bb_cage", input.value, 4096);
        var parts = res.split("\n");
        var v = VERDICTS[parts[0]] || VERDICTS["2"];
        var why = parts[1] || "";
        var rule = parts[2] || "";
        box.setAttribute("data-verdict", v.key);
        badge.textContent = v.label;
        reason.textContent = why + (rule ? " Rule: " + rule + "." : "");
      }).catch(function () {
        box.setAttribute("data-verdict", "deny");
        badge.textContent = "unavailable";
        reason.textContent = "The WebAssembly module could not be loaded in this browser.";
      });
    }

    if (chips) {
      chips.addEventListener("click", function (ev) {
        var t = ev.target.closest ? ev.target.closest(".chip") : null;
        if (!t) return;
        input.value = t.getAttribute("data-cmd") || t.textContent;
        apply();
      });
    }
    run.addEventListener("click", apply);
    input.addEventListener("keydown", function (ev) {
      if (ev.key === "Enter") apply();
    });
    apply();
  }

  // ---------- copy button ----------

  function setupCopy() {
    document.querySelectorAll("[data-copy]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var src = document.querySelector(btn.getAttribute("data-copy"));
        if (!src) return;
        var text = src.textContent;
        var done = function () {
          var old = btn.textContent;
          btn.textContent = "Copied";
          setTimeout(function () { btn.textContent = old; }, 1600);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text, done); });
        } else {
          fallbackCopy(text, done);
        }
      });
    });
  }

  function fallbackCopy(text, done) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); done(); } catch (e) { /* leave it */ }
    document.body.removeChild(ta);
  }

  // ---------- hero: blood cells on a canvas, moved by the wasm module ----------

  function setupCells() {
    var canvas = document.getElementById("cells-canvas");
    if (!canvas || !canvas.getContext) return;
    var ctx = canvas.getContext("2d");
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    var COUNT = 46;
    var STRIDE = 20;
    var cellsPtr = 0;
    var paramsPtr = 0;
    var ex = null;
    var w = 0, h = 0, dpr = 1;
    var pointer = { x: -9999, y: -9999, active: false };
    var t0 = 0;

    function resize() {
      var rect = canvas.getBoundingClientRect();
      w = Math.max(1, Math.round(rect.width));
      h = Math.max(1, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function initCells() {
      var par = new DataView(new ArrayBuffer(16));
      par.setFloat32(0, w, true);
      par.setFloat32(4, h, true);
      par.setUint32(8, (Date.now() & 0xffff) >>> 0, true);
      par.setUint32(12, COUNT, true);
      new Uint8Array(ex.memory.buffer, paramsPtr, 16).set(new Uint8Array(par.buffer));
      ex.bb_cells_init(cellsPtr, COUNT * STRIDE, paramsPtr, 16);
    }

    function step(dt) {
      var par = new DataView(new ArrayBuffer(20));
      par.setFloat32(0, Math.min(dt, 0.05), true);
      par.setFloat32(4, w, true);
      par.setFloat32(8, h, true);
      par.setFloat32(12, pointer.active ? pointer.x : w * 0.5, true);
      par.setFloat32(16, pointer.active ? pointer.y : h * 0.5, true);
      new Uint8Array(ex.memory.buffer, paramsPtr, 20).set(new Uint8Array(par.buffer));
      ex.bb_cells_step(cellsPtr, COUNT * STRIDE, paramsPtr, 20);
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      var f = new Float32Array(ex.memory.buffer, cellsPtr, COUNT * 5);
      for (var i = 0; i < COUNT; i++) {
        var k = i * 5;
        var x = f[k], y = f[k + 1], r = f[k + 4];
        // a red blood cell: dark disc, lighter rim, dimple in the middle
        var g = ctx.createRadialGradient(x - r * 0.25, y - r * 0.25, r * 0.1, x, y, r);
        g.addColorStop(0, "rgba(196, 44, 62, 0.20)");
        g.addColorStop(0.45, "rgba(150, 24, 42, 0.30)");
        g.addColorStop(0.82, "rgba(214, 62, 80, 0.42)");
        g.addColorStop(1, "rgba(122, 31, 43, 0.0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function frame(now) {
      if (!t0) t0 = now;
      var dt = (now - t0) / 1000;
      t0 = now;
      step(dt);
      draw();
      if (!reduce) requestAnimationFrame(frame);
    }

    function start() {
      loadWasm().then(function (exports) {
        ex = exports;
        cellsPtr = ex.blood_alloc(COUNT * STRIDE, 16) >>> 0;
        paramsPtr = ex.blood_alloc(24, 16) >>> 0;
        resize();
        initCells();
        if (reduce) {
          draw();
        } else {
          requestAnimationFrame(frame);
        }
      }).catch(function () {
        // no wasm: the hero still reads fine without the cells
        canvas.style.display = "none";
      });
    }

    var rt = 0;
    window.addEventListener("resize", function () {
      clearTimeout(rt);
      rt = setTimeout(function () {
        if (!ex) return;
        resize();
        initCells();
        if (reduce) draw();
      }, 150);
    });

    var hero = canvas.parentElement;
    if (hero) {
      hero.addEventListener("pointermove", function (ev) {
        var rect = canvas.getBoundingClientRect();
        pointer.x = ev.clientX - rect.left;
        pointer.y = ev.clientY - rect.top;
        pointer.active = true;
      });
      hero.addEventListener("pointerleave", function () { pointer.active = false; });
    }

    start();
  }

  function init() {
    setupBrief();
    setupCage();
    setupCopy();
    setupCells();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
