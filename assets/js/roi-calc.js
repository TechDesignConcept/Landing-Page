// Modern AI Enablement ROI calculator
// Anchors only. Real numbers need a baseline measurement.
(function(){
    function init(){
        var devsEl = document.getElementById("roi-devs");
        if (!devsEl) return; // not on this page
        var fmt = function(n){
            var r = Math.round(n);
            return (r < 0 ? "-A$" : "A$") + Math.abs(r).toLocaleString("en-AU");
        };
        // Read a field as a number between 0 and max; anything else counts as 0.
        var num = function(id, max){
            var v = parseFloat(el(id).value);
            if (!isFinite(v) || v < 0) return 0;
            return Math.min(v, max);
        };
        var el = function(id){ return document.getElementById(id); };

        function calc(){
            var devs = num("roi-devs", 100000);
            var salary = num("roi-salary", 1000000);
            var uplift = num("roi-uplift", 1);
            var kw = num("roi-kw", 1000000);
            var kwcost = num("roi-kwcost", 1000000);

            var captureDev = 0.70;
            var captureKw = 0.30;
            var kwUplift = 0.08;
            var licDev = 700;
            var licKw = 540;

            var eng = devs * salary * uplift * captureDev;
            var know = kw * kwcost * kwUplift * captureKw;
            var lic = devs * licDev + kw * licKw;
            var total = eng + know;
            var net = total - lic;

            el("roi-eng").textContent = fmt(eng);
            el("roi-know").textContent = fmt(know);
            el("roi-lic").textContent = fmt(lic);
            el("roi-total").textContent = fmt(total);
            el("roi-net").textContent = fmt(net);
        }

        ["roi-devs","roi-salary","roi-uplift","roi-kw","roi-kwcost"].forEach(function(id){
            var node = el(id);
            if (!node) return;
            node.addEventListener("input", calc);
            node.addEventListener("change", calc);
        });
        calc();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();
