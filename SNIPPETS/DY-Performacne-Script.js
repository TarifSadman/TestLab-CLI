!(function () {
    function e(e) {
        for (var t = [], o = [e], i = 0; o.length; ) {
            var a = o.pop();
            if ("boolean" == typeof a) i += 4;
            else if ("string" == typeof a) i += 2 * a.length;
            else if ("number" == typeof a) i += 8;
            else if ("object" == typeof a && -1 === t.indexOf(a))
                for (var n in (t.push(a), a)) o.push(a[n]);
        }
        return i;
    }
    const t = Object.keys(DYO.otags)
        .map((t) => {
            let o = DYO.otags[t];
            return {id: t, name: o.displayName, size: e(o)};
        })
        .sort((e, t) => t.size - e.size);
    console.log(t);
    const o = {
        type: "horizontalBar",
        data: {
            labels: t.map((e) => `${e.name} [${e.id}]`),
            datasets: [
                {
                    label: "campaign size",
                    backgroundColor: "rgba(255, 99, 132, 0.5)",
                    borderColor: "rgb(255, 99, 132)",
                    borderWidth: 1,
                    data: t.map((e) => e.size),
                },
            ],
        },
        options: {
            elements: {rectangle: {borderWidth: 2}},
            responsive: !0,
            legend: {display: !1},
            title: {display: !1},
        },
    };
    window.open(
        `https://quickchart.io/chart?height=1200&width=1200&c=${encodeURIComponent(JSON.stringify(o))}`
    );
})();
