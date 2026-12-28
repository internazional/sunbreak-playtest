// tools/techtree/page/picture.ts
var e = (e) => e.replace(/[&<>"]/g, (e) => `&#${e.charCodeAt(0)};`);
function t(t, n, r = "") {
	let i = t.icons[n];
	return i ? `<svg class="ic ${r}" viewBox="0 0 ${i.grid} ${i.grid}" aria-hidden="true">${i.layers.map(([n, r]) => `<path class="i-${e(n)}" ${i.palette?.[n] ? `style="fill:${e(i.palette[n])}"` : `fill="${e(t.palette[n] ?? "#fff")}"`} d="${e(r)}"/>`).join("")}</svg>` : "";
}
function n(e, t, n) {
	e.width = e.height = n;
	let r = e.getContext("2d");
	if (!r) return;
	let i = /* @__PURE__ */ new Map(), a = (e) => typeof e == "object" && e && "gradient" in e ? i.get(e.gradient) : e;
	r.scale(n / 256, n / 256);
	for (let [e, ...n] of t) if (e === "g") {
		let [e, t, a, o] = n, s = t === "linear" ? r.createLinearGradient(...a) : r.createRadialGradient(...a);
		for (let [e, t] of o) s.addColorStop(e, t);
		i.set(e, s);
	}
	for (let [e, ...n] of t) e !== "g" && (e === "=" ? r[n[0]] = a(n[1]) : typeof r[e] == "function" && r[e](...n));
}
// tools/techtree/page/card.ts
function r(e, t = {}, ...n) {
	let r = document.createElement(e);
	for (let [e, n] of Object.entries(t)) n != null && n !== !1 && (e === "html" ? r.innerHTML = String(n) : e.startsWith("on") ? r.addEventListener(e.slice(2), n) : r.setAttribute(e === "cls" ? "class" : e, n === !0 ? "" : String(n)));
	let i = (e) => {
		Array.isArray(e) ? e.forEach(i) : e != null && e !== !1 && r.append(e);
	};
	return n.forEach(i), r;
}
var i = (e) => (Math.round(e * 100) / 100).toLocaleString("en-GB", { maximumFractionDigits: 2 }), a = (e, t) => typeof e == "object" ? e[t] : e, o = (e, t) => {
	if (typeof e != "object") return "";
	let [n, r] = [e[0], e[t]];
	return r > n ? "▲" : r < n ? "▼" : "";
}, s = (e) => /^[%\u00d7]/.test(e);
function c(e, t) {
	let n = a(e.value, t), c = `${e.sign ?? ""}${typeof n == "number" ? i(n) : n}${e.unit ? (s(e.unit) ? "" : "\xA0") + e.unit : ""}`, l = o(e.value, t);
	return l ? [r("b", { cls: "up" }, c), r("span", { cls: "was" }, `${l} was ${i(e.value[0])}`)] : r("b", {}, c);
}
var l = [
	"I",
	"II",
	"III",
	"IV",
	"V",
	"VI"
];
function u(e, n) {
	if (!n.cost) return null;
	let a = e.plan.race.resources, o = (n, o, s = a[n].name) => r("span", {
		cls: "res",
		title: s
	}, r("i", { html: t(e.data, a[n].icon) }), r("b", {}, i(o)), r("span", { cls: "sr" }, ` ${s}`));
	return r("div", { cls: "price" }, o(0, n.cost[0]), n.cost[1] > 0 && o(1, n.cost[1]), n.supply ? o(2, n.supply) : null, n.time !== void 0 && r("span", {
		cls: "res",
		title: "Time"
	}, r("i", { html: t(e.data, "time") }), r("b", {}, `${i(n.time)} s`)));
}
var d = (e) => e.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
function f(e, t) {
	let n = e.clips?.[d(t)];
	if (!n) return null;
	let r = document.createElement("video"), i = matchMedia("(prefers-reduced-motion:reduce)").matches;
	return r.className = "film", r.muted = r.loop = r.playsInline = !0, r.autoplay = !i, r.controls = i, r.src = n, r.setAttribute("aria-label", `${t} in the game`), r;
}
var p = (e, t) => r("button", {
	cls: "chip",
	type: "button",
	onclick: (n) => {
		n.stopPropagation(), e.go(t);
	}
}, e.portrait(t, "tiny"), e.plan.nameOf(t)), m = (e, t) => t.map((t) => typeof t == "string" ? p(e, t) : r("span", { cls: "either" }, t.flatMap((t, n) => n ? [r("em", {}, "or"), p(e, t)] : [p(e, t)]))), h = (e, ...t) => r("div", { cls: "row" }, r("span", { cls: "label" }, e), r("div", { cls: "chips" }, ...t));
function g(e, t) {
	let n = e.data.nodes[t], d = e.data.nodes, p = e.plan, g = p.race, _ = e.state, v = (e) => p.shown.has(e), y = p.homeOf(t), b = p.before(t).filter((e) => e !== y), x = Object.values(d).filter((e) => v(e.id) && p.homeOf(e.id) === t && e.kind !== "ability"), S = Object.values(d).filter((e) => v(e.id) && e.kind !== "ability" && p.homeOf(e.id) !== t && p.before(e.id).flat().includes(t)), C = e.planned ? {
		name: e.data.plan.names[t],
		home: e.data.plan.moves[t],
		needs: e.data.plan.needs[t]
	} : {}, w = n.kind === "upgrade" ? "Learned at" : n.kind === "ability" ? "Whose" : "Made at", T = n.kind === "ability" ? n.homes.filter(v) : y ? [y, ...n.homes.filter((e) => e !== y && v(e) && !(e in {}) && !C.home)] : [], E = n.status === "planned" ? "Planned: not in the game yet" : n.status === "coming" ? "Its rules are in the game; players are not offered it yet" : "", D = n.needs.filter((e) => typeof e != "string" || !g.spine.includes(e)).map((e) => typeof e == "string" ? p.nameOf(e) : e.map(p.nameOf).join(" or the ")), O = C.home ? `Today it is made in the ${p.nameOf(n.home)}. Planned: the ${p.nameOf(C.home)}.` : C.needs && n.status === "game" ? `Today it needs ${D.length ? `only the ${D.join(" and the ")}` : "no other building"}; the tree shows it as planned.` : "", k = n.figures.filter((e) => !e.note), A = n.figures.filter((e) => e.note);
	return r("div", { cls: "in" }, r("div", { cls: "top" }, e.portrait(t, "big"), r("div", {}, r("h3", {}, n.name), r("p", { cls: "role" }, n.role, n.armour.length > 0 && ` · ${n.armour.join(", ")}`), u(e, n.ranks && n.ranks.length > 1 ? {} : n))), f(e.data, n.name), E && r("p", { cls: "mark" }, E), O && r("p", { cls: "mark" }, O), n.line && r("p", { cls: "line" }, n.line), n.about && n.about !== n.line && r("p", { cls: "about" }, n.about), k.length > 0 && r("dl", { cls: "figures" }, k.map((e) => r("div", {}, r("dt", {}, e.label), r("dd", {}, c(e, _))))), n.strong.length > 0 && r("dl", { cls: "figures wide" }, n.strong.map((e) => r("div", {}, r("dt", {}, `Against ${e.against}`), r("dd", {}, c({
		value: e.bonus,
		sign: "+",
		unit: "damage"
	}, _))))), A.length > 0 && r("dl", { cls: "figures wide" }, A.map((e) => r("div", {}, r("dt", {}, e.label), r("dd", {}, c(e, _), r("small", {}, e.note))))), n.levels && r("table", { cls: "levels" }, r("thead", {}, r("tr", {}, [
		"Level",
		"Experience",
		"Health",
		"Damage",
		"Learns"
	].map((e) => r("th", { scope: "col" }, e)))), r("tbody", {}, n.levels.map((e) => r("tr", {}, r("th", { scope: "row" }, String(e.level)), r("td", {}, i(e.xp)), r("td", { cls: o(e.health, _) ? "up" : "" }, i(e.health[_])), r("td", { cls: o(e.damage, _) ? "up" : "" }, i(e.damage[_])), r("td", {}, e.learns.map((e) => d[e]?.name).join(", ") || "–"))))), n.ranks && (n.ranks.length > 1 || n.ranks[0].gives) && r("div", { cls: "ranks" }, n.ranks.map((t, i) => r("div", { cls: "rank" }, r("b", { cls: "num" }, n.ranks.length > 1 ? l[i] : ""), r("div", {}, t.gives && r("div", {}, t.gives), n.ranks.length > 1 && u(e, t), t.needs.filter((e) => i > 0 || !b.includes(e)).length > 0 && r("small", {}, `needs the ${t.needs.map((e) => p.nameOf(e)).join(", ")}`))))), n.has.filter((e) => d[e]).length > 0 && r("div", { cls: "abilities" }, n.has.filter((e) => d[e]).map((t) => {
		let n = d[t], o = n.figures.filter((e) => ![
			"level",
			"passive",
			"gain"
		].includes(e.key)).map((e) => `${e.label.toLowerCase()} ${e.sign ?? ""}${typeof a(e.value, _) == "number" ? i(a(e.value, _)) : String(a(e.value, _)).toLowerCase()}${e.unit ? `${s(e.unit) ? "" : "\xA0"}${e.unit}` : ""}`);
		return r("div", { cls: "ability" }, e.portrait(t, "small"), r("div", {}, r("b", {}, n.name), n.level ? r("span", { cls: "from" }, ` from level ${n.level}`) : null, n.learn ? r("span", { cls: "from" }, p.nameOf(n.learn) === n.name ? " has to be learned" : ` learned with ${p.nameOf(n.learn)}`) : null, r("div", {}, n.line), o.length > 0 && r("small", {}, o.join(" · "))));
	})), T.length > 0 && h(w, m(e, T)), b.length > 0 && h(n.kind === "ability" ? "Learn first" : "Needs", m(e, b)), n.kind === "upgrade" && h("Counts for", n.counts?.length ? m(e, n.counts.filter((e) => d[e] && v(e))) : r("span", {}, "Everybody")), n.upgrades.filter(v).length > 0 && h("Upgrades", m(e, n.upgrades.filter(v))), x.length > 0 && h("Makes", m(e, x.map((e) => e.id))), S.length > 0 && h("Opens", m(e, S.map((e) => e.id))), g.states.some((e) => e.building === t) && h("Lifts you to", r("span", {}, g.states.filter((e) => e.building === t).map((e) => `${e.name}, with ${i(e.share)}% of the map held for ${e.hold} s`).join("; "))), C.name && r("p", { cls: "mark" }, `Will be called ${C.name}.`), n.source && r("p", { cls: "source" }, `Written in ${n.source}`));
}
// tools/techtree/page/court.ts
var _ = (e) => {
	let t = e;
	return () => (t = (t * 8121 + 28411) % 134456) / 134456;
}, v = (e) => String(Math.round(e * 10) / 10);
function y(e, t) {
	let n = _(4711), r = "", i = "", a = (r, a, o, s) => {
		n() < e && (i += `<path fill="${t[Math.floor(n() * t.length)]}" d="M${v(r - o / 2)} ${v(a)}V${v(a - s * .7)}Q${v(r - o / 2)} ${v(a - s * .9)} ${v(r)} ${v(a - s)}Q${v(r + o / 2)} ${v(a - s * .9)} ${v(r + o / 2)} ${v(a - s * .7)}V${v(a)}Z"/>`);
	};
	for (let e = -20; e < 1640;) {
		let t = n(), i = Math.abs(e - 1080) / 700, o = (46 + t * 92) * (1.25 - Math.min(.75, i)), s = 15 + n() * 17;
		if (t > .34) {
			r += `M${v(e)} 0V${v(-o)}L${v(e + s / 2)} ${v(-o - s * (1.5 + n()))}L${v(e + s)} ${v(-o)}V0Z`, r += `M${v(e - 2.4)} ${v(-o)}h${v(s + 4.8)}v3.4h${v(-s - 4.8)}Z`;
			for (let t = -o + 27; t < -8; t += 25) a(e + s / 2, t, s * .3, 17);
			e += s + n() * 5;
		} else {
			let t = 3 + Math.floor(n() * 4), i = t * 14 + 6, s = o * .6;
			r += `M${v(e)} 0V${v(-s)}L${v(e + i * .5)} ${v(-s - 24)}L${v(e + i)} ${v(-s)}V0Z`;
			for (let n = 0; n <= t; n++) r += `M${v(e + 1 + n * 14)} 0V${v(-s - 7)}l1.7 -7l1.7 7V0Z`;
			for (let n = 0; n < t; n++) a(e + 9.8 + n * 14, -6, 6, s - 13);
			e += i + n() * 7;
		}
	}
	return {
		stone: r,
		windows: i
	};
}
var b = "#d23a55", x = "#a86cf0", S = "#ffd98a", C = [
	{
		sky: [
			"#17131f",
			"#2b2536",
			"#4b4156"
		],
		orb: [
			"#cfc4dc",
			1330,
			17
		],
		stone: ["#191522", "#0c0a11"],
		glass: [x, "#7d6a96"],
		lit: .1,
		glow: "#a48fc4",
		lake: ["#15111c", "#0d0a12"],
		memory: .62
	},
	{
		sky: [
			"#1c1030",
			"#4a1f58",
			"#a84a68"
		],
		orb: [
			"#f0c0e0",
			1330,
			20
		],
		stone: ["#27152f", "#120a19"],
		glass: [
			x,
			b,
			"#f0a040",
			x,
			b
		],
		lit: .86,
		glow: "#e07ab0",
		lake: ["#2a1436", "#0f0a17"],
		memory: .8
	},
	{
		sky: [
			"#5a3418",
			"#c98a3c",
			"#ffe2a4"
		],
		orb: [
			"#fff6dc",
			1080,
			46
		],
		stone: ["#8a6434", "#4a3118"],
		glass: [
			"#fff3cc",
			S,
			"#ffe9b4"
		],
		lit: 1,
		glow: "#ffe0a0",
		lake: ["#7a5226", "#1a1209"],
		memory: .95
	}
], w = "repeating-linear-gradient(58deg,#0000 0 17px,#0b07108c 17px 18.5px),repeating-linear-gradient(-58deg,#0000 0 17px,#0b07108c 17px 18.5px)", T = {
	css: `
[data-race="1"]{--serif:"Palatino Linotype",Palatino,"Book Antiqua",Georgia,serif;--title:700 2.6em/1.05 var(--serif);--label:700 1em/1.25 var(--serif);--name:700 .96em/1.18 var(--serif);--round:5px;--small:50%;--shape:polygon(0 100%,0 33%,1.5% 26%,6% 19.5%,14% 14%,25% 9.6%,37% 6%,45% 3%,50% 0,55% 3%,63% 6%,75% 9.6%,86% 14%,94% 19.5%,98.5% 26%,100% 33%,100% 100%);--mark:polygon(50% 0,100% 50%,50% 100%,0 50%);
--bg:#0f0b14;--ink:#f3eade;--ink2:#bfb2c2;--edge:#ffffff1a;--edge2:#ffffff3d;--hair:#ffffff17;--cloth:#b3304a;--need:#d8707f;--need-ink:#f0a3ae;--well:#0c0811}
[data-race="1"][data-state="0"]{--bed:#15111b;--card:#1b1622;--now:#221c2b;--accent:#b7a8d0;--line:#776c88;--line-strong:#a79bb8;--lit:#e6dcff;--up:#d9c8ff;--chosen:linear-gradient(#5b4f72,#3b334c);--chosen-ink:#fff8ff;--hero-ink:#d9c8ff;--metal:linear-gradient(#a79cb4,#4c4458);--hero:linear-gradient(#efe6ff,#7a6c96);--glass:${w},linear-gradient(#2b2438,#332a40 55%,#221d2d)}
[data-race="1"][data-state="1"]{--bg:#120b18;--bed:#1a1022;--card:#22152c;--now:#2c1a35;--accent:#e29ac6;--line:#8e5a86;--line-strong:#cf83b4;--lit:#ffc4e6;--up:#ffb0dc;--chosen:linear-gradient(#a3345f,#6b2050);--chosen-ink:#fff3f8;--hero-ink:#ffc4e6;--metal:linear-gradient(#dcae78,#75513a);--hero:linear-gradient(#ffe3c0,#c06a92);--glass:${w},linear-gradient(#4a2c7c,#7a2350 55%,#9c4a2c)}
[data-race="1"][data-state="2"]{--bg:#1a1209;--ink:#fff4dc;--ink2:#dcc8a2;--bed:#241a0d;--card:#2d2110;--now:#372813;--accent:#ffd98a;--line:#a37c40;--line-strong:#ecc88c;--lit:#fff0bd;--up:#ffdf8f;--need:#f0906a;--need-ink:#ffb796;--chosen:linear-gradient(#f0c56e,#b9802e);--chosen-ink:#241606;--hero-ink:#ffe6a8;--well:#180f05;--metal:linear-gradient(#fffdf2,#d9ab5a);--hero:linear-gradient(#ffffff,#e9b656);--glass:${w.replaceAll("#0b07108c", "#6b431673")},linear-gradient(#fff1c4,#efc163 52%,#b87d30)}
[data-race="1"][data-state="2"] .plate .i-gold{fill:#85551a}
`,
	scene: function(e) {
		let t = C[e], n = y(t.lit, t.glass), r = y(1, [
			S,
			"#ffc766",
			"#ffe9b4"
		]), i = _(99 + e), [a, o, s] = t.orb, c = "";
		if (e === 0) for (let e = 0; e < 150; e++) {
			let e = i() * 1700, t = i() * 205, n = 9 + i() * 20;
			c += `M${v(e)} ${v(t)}l${v(-n * .16)} ${v(n)}`;
		}
		if (e === 1) for (let e = 0; e < 46; e++) {
			let e = i() * 1600, t = 26 + i() * 170;
			c += `M${v(e)} ${v(t)}h${v(1 + i() * 1.6)}`;
		}
		if (e === 2) for (let e = 0; e < 12; e++) {
			let t = -Math.PI + (e + .5) * Math.PI / 12;
			c += `M${v(o + Math.cos(t) * 58)} ${v(150 + Math.sin(t) * 58)}L${v(o + Math.cos(t - .03) * 900)} ${v(150 + Math.sin(t - .03) * 900)}L${v(o + Math.cos(t + .03) * 900)} ${v(150 + Math.sin(t + .03) * 900)}Z`;
		}
		let l = "";
		for (let e = 0; e < 26; e++) {
			let t = 212 + e * e * .16 + e * 1.5, n = i() * 1500;
			l += `M${v(n)} ${v(t)}h${v(70 + i() * 240)}`;
		}
		return `<svg viewBox="0 0 1600 300" preserveAspectRatio="xMidYMax slice"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${t.sky[0]}"/><stop offset=".6" stop-color="${t.sky[1]}"/><stop offset="1" stop-color="${t.sky[2]}"/></linearGradient>
<linearGradient id="t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${t.stone[0]}"/><stop offset="1" stop-color="${t.stone[1]}"/></linearGradient><linearGradient id="l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${t.lake[0]}"/><stop offset="1" stop-color="${t.lake[1]}"/></linearGradient>
<linearGradient id="d" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="-96"><stop offset="0" stop-color="#e0a24a"/><stop offset="1" stop-color="#7a4a1c" stop-opacity="0"/></linearGradient><radialGradient id="o"><stop offset="0" stop-color="${a}" stop-opacity=".5"/><stop offset="1" stop-color="${a}" stop-opacity="0"/></radialGradient><filter id="g" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.4"/></filter></defs>
<rect width="1600" height="210" fill="url(#s)"/><circle cx="${o}" cy="${e === 2 ? 150 : 62}" r="${s * 6}" fill="url(#o)"/>${e === 2 ? `<path d="${c}" fill="#fff0c4" opacity=".16"/>` : ""}<circle cx="${o}" cy="${e === 2 ? 150 : 62}" r="${s}" fill="${a}" opacity=".85"/>
<g transform="translate(0 208)"><path d="${n.stone}" fill="url(#t)"/><g filter="url(#g)" opacity=".75">${n.windows}</g>${n.windows}</g>
<rect y="208" width="1600" height="92" fill="url(#l)"/><g transform="translate(0 208) scale(1 -.66)" opacity="${t.memory}"><path d="${r.stone}" fill="url(#d)" opacity=".55"/><g opacity=".9">${r.windows}</g></g>
<path d="${l}" stroke="${t.lake[1]}" stroke-width="2.2" opacity=".7"/><path d="M0 208H1600" stroke="${t.glow}" stroke-width="1" opacity=".5"/>${e === 0 ? `<path d="${c}" stroke="#d6cbe6" stroke-width="1" opacity=".22"/>` : e === 1 ? `<path d="${c}" stroke="#ffcf9a" stroke-width="2.2" stroke-linecap="round" opacity=".7"/>` : ""}</svg>`;
	},
	window: function(e) {
		let t = [
			[
				"#3a3246",
				"#2c2636",
				"#463c54",
				"#332c40"
			],
			[
				"#7d49c9",
				"#a92850",
				"#c8562e",
				"#5a34a0"
			],
			[
				"#ffe6ae",
				"#f4b64e",
				"#ffd27a",
				"#fff3d0"
			]
		][e], n = [
			"#8d8295",
			"#d9a86a",
			"#fff0c0"
		][e], r = "M3 44V18Q3 9 15 2Q27 9 27 18V44Z";
		return `<svg viewBox="0 0 30 46"><defs><clipPath id="w${e}"><path d="${r}"/></clipPath></defs><g clip-path="url(#w${e})"><path fill="${t[0]}" d="M0 0H15V20L0 30Z"/><path fill="${t[1]}" d="M15 0H30V30L15 20Z"/><path fill="${t[2]}" d="M0 30L15 20V46H0Z"/><path fill="${t[3]}" d="M30 30L15 20V46H30Z"/><path stroke="#0b0710" stroke-width="1.6" fill="none" d="M15 2V46M0 30L15 20L30 30M0 42L15 32L30 42M4 12L15 20L26 12"/></g><path d="${r}" fill="none" stroke="${n}" stroke-width="2"/></svg>`;
	}
}, E = (e) => e.x + e.w / 2;
function D(e, t = 7) {
	let n = e.filter((t, n) => n === 0 || Math.abs(t[0] - e[n - 1][0]) + Math.abs(t[1] - e[n - 1][1]) > .5), r = (e) => String(Math.round(e * 10) / 10);
	if (n.length < 2) return "";
	let i = `M${r(n[0][0])} ${r(n[0][1])}`;
	for (let e = 1; e < n.length; e++) {
		let [a, o] = n[e], s = n[e + 1];
		if (!s) {
			i += `L${r(a)} ${r(o)}`;
			break;
		}
		let [c, l] = n[e - 1], u = Math.hypot(a - c, o - l), d = Math.hypot(s[0] - a, s[1] - o), f = Math.min(t, u / 2, d / 2);
		i += `L${r(a - (a - c) / u * f)} ${r(o - (o - l) / u * f)}Q${r(a)} ${r(o)} ${r(a + (s[0] - a) / d * f)} ${r(o + (s[1] - o) / d * f)}`;
	}
	return i;
}
function O(e) {
	let t = [], n = /* @__PURE__ */ new Map(), { shaft: r, gap: i, narrow: a } = e;
	e.bands.forEach((e, t) => e.blocks.forEach((e) => {
		e.as === "plate" && n.set(e.id, {
			block: e,
			band: t
		});
	}));
	let o = new Map(e.bands.map((e, t) => [e.spine, t])), s = /* @__PURE__ */ new Map(), c = [
		7,
		-7,
		12,
		-12
	], l = (e) => (s.has(e) || s.set(e, c[s.size % c.length]), s.get(e)), u = (t, n) => e.bands[t].rows[n][0] - i / 2, d = (t, n) => e.bands[t].rows[n][1] + i / 2;
	e.bands.forEach((n, i) => {
		let o = n.plate, s = e.bands[i - 1];
		s && t.push(a ? {
			from: s.spine,
			to: [n.spine],
			kind: "spine",
			d: D([[r, s.plate.y + s.plate.h * .7], [r, o.y + o.h * .7]])
		} : {
			from: s.spine,
			to: [n.spine],
			kind: "spine",
			d: D([[E(s.plate), s.foot], [E(o), o.y + 6]]),
			end: [E(o), o.y]
		});
		for (let e of n.blocks) {
			let s = e.as === "spine" ? [E(o), o.y + o.h * .4] : [E(e.plate), e.plate.y + e.plate.h * .5];
			if (e.as === "plate" && e.needs.includes(n.spine)) {
				let s = e.plate;
				t.push(a ? {
					from: n.spine,
					to: [e.id],
					kind: "opens",
					d: D([
						[r, o.y + o.h * .7],
						[r, s.y + s.h / 2],
						[E(s), s.y + s.h / 2]
					])
				} : {
					from: n.spine,
					to: [e.id],
					kind: "opens",
					d: D([
						[E(o), o.y + o.h * .62],
						[r, o.y + o.h * .62],
						[r, u(i, e.row)],
						[E(s), u(i, e.row)],
						[E(s), s.y + 4]
					]),
					end: [E(s), s.y]
				});
			}
			for (let n of e.groups) {
				let i = n.items.filter((e) => !e.upgrade), c = n.items.filter((e) => e.upgrade), l = (e) => e.y - 9;
				if (!n.items[0]) continue;
				let u = (t) => {
					if (e.as === "spine" && !a) return [
						s,
						[s[0], t],
						[r, t]
					].slice(+(t < o.y + o.h));
					if (e.as === "spine") return [[r, o.y + o.h * .7], [r, t]];
					let n = e.groups[0].box.x - 7;
					return t < e.plate.y + e.plate.h && !a ? [[s[0], t]] : [
						s,
						[n, s[1]],
						[n, t]
					];
				}, d = /* @__PURE__ */ new Map();
				for (let e of c) {
					let t = Math.round(E(e.plate)), n = [...d.keys()].find((e) => Math.abs(e - t) < 4) ?? t;
					d.set(n, [...d.get(n) ?? [], e]);
				}
				for (let n of i) {
					let r = l(n.plate);
					t.push({
						from: e.id,
						to: [n.id],
						kind: "makes",
						d: D([
							...u(r),
							[E(n.plate), r],
							[E(n.plate), n.plate.y + 6]
						], 5)
					});
				}
				for (let [, n] of d) {
					let r = [...n].sort((e, t) => e.plate.y - t.plate.y)[0], i = l(r.plate);
					for (let a of n) t.push({
						from: e.id,
						to: [a.id],
						kind: "makes",
						d: D([
							...u(i),
							[E(r.plate), i],
							[E(r.plate), a.plate.y + a.plate.h / 2]
						], 5)
					});
				}
			}
		}
	});
	let f = (e) => 10 + c.indexOf(e) * 6, p = (e, t) => {
		let i = n.get(e);
		if (!i) return null;
		let { block: o } = i, s = o.plate, c = l(e);
		return a ? {
			points: [[E(s), s.y + s.h * .68], [r + f(c), s.y + s.h * .68]],
			band: i.band,
			row: o.row,
			off: f(c)
		} : t ? {
			points: [[E(s), o.foot], [E(s), d(i.band, o.row) + c]],
			band: i.band,
			row: o.row,
			off: c
		} : {
			points: [
				[E(s), s.y + s.h * .72],
				[o.box.x - 15 + c / 3, s.y + s.h * .72],
				[o.box.x - 15 + c / 3, u(i.band, o.row) + c]
			],
			band: i.band,
			row: o.row,
			off: c
		};
	}, m = (e, n, i, a, o = !1) => {
		let s = p(e, a);
		if (!s) return;
		let c = i(s);
		t.push({
			from: e,
			to: n,
			kind: "needs",
			d: D([...s.points, ...c.points]),
			...c.at ? { end: c.at } : {},
			...o && c.at ? { or: [(c.at[0] + r) / 2 - 4, c.at[1]] } : {}
		});
	};
	return e.bands.forEach((e, t) => {
		for (let t of e.needs) o.has(t) || m(t, [e.spine], ({ off: t, points: n }) => {
			let i = e.plate.y + e.plate.h * .44, o = r + t;
			return a ? {
				points: [[o, e.plate.y + e.plate.h * .6]],
				at: null
			} : {
				points: [
					[o, n[n.length - 1][1]],
					[o, i],
					[e.plate.x + e.plate.w - 3, i]
				],
				at: [e.plate.x + e.plate.w, i]
			};
		}, !0, t === e.either[0]);
		for (let i of e.blocks) {
			let e = i.as === "later" ? [i.id] : i.as === "plate" ? i.needs.filter((e) => !o.has(e)) : [], s = i.plate;
			for (let n of e) s && m(n, i.as === "later" ? i.groups.flatMap((e) => e.items.map((e) => e.id)) : [i.id], (e) => {
				let n = i.needs.some((e) => o.has(e)), c = E(s) + (n ? 12 : 0), l = u(t, i.row) + e.off;
				return a ? {
					points: [[r + e.off, s.y + s.h * .36], [E(s), s.y + s.h * .36]],
					at: [s.x - 1, s.y + s.h * .36]
				} : {
					points: e.band === t && e.row + 1 === i.row ? [[c, l], [c, s.y + 4]] : [
						[r + e.off, e.points[e.points.length - 1][1]],
						[r + e.off, l],
						[c, l],
						[c, s.y + 4]
					],
					at: [c, s.y]
				};
			}, !0);
			for (let e of i.groups) for (let s of e.needs) {
				if (o.has(s)) continue;
				let c = n.get(s);
				if (!c) continue;
				let l = e.box, u = c.band < t || c.block.row <= i.row, f = l.x + Math.min(22, l.w / 2);
				m(s, e.items.map((e) => e.id), (e) => {
					if (a) return {
						points: [[r + e.off, l.y + 12], [l.x + 1, l.y + 12]],
						at: [l.x, l.y + 12]
					};
					let n = d(t, i.row) + e.off;
					return {
						points: c.band === t && (c.block.row === i.row || c.block.row === i.row + 1) ? [[f, n], [f, l.y + l.h - 1]] : [
							[r + e.off, e.points[e.points.length - 1][1]],
							[r + e.off, n],
							[f, n],
							[f, l.y + l.h - 1]
						],
						at: [f, l.y + l.h]
					};
				}, u);
			}
		}
	}), t;
}
// tools/techtree/page/nightshift.ts
var k = (e) => {
	let t = e;
	return () => (t = (t * 8121 + 28411) % 134456) / 134456;
}, A = (e) => String(Math.round(e * 10) / 10), j = "#ffb454", M = "#7fe9ff", N = "#ff4fa3", P = "#ffe2ad", ee = [
	{
		sky: [
			"#20232c",
			"#4a3f46",
			"#c9793e"
		],
		far: "#2b2c35",
		near: "#15171c",
		awake: .12,
		signs: [],
		wet: "#1a1c22"
	},
	{
		sky: [
			"#070a12",
			"#0f1826",
			"#1d3447"
		],
		far: "#121b28",
		near: "#0a0e15",
		awake: .34,
		signs: [
			M,
			M,
			j
		],
		wet: "#0b1119"
	},
	{
		sky: [
			"#0c0718",
			"#241038",
			"#5a1c5c"
		],
		far: "#1b1230",
		near: "#0c0815",
		awake: .55,
		signs: [
			N,
			M,
			N,
			j,
			"#a97bff"
		],
		wet: "#120a1e"
	}
];
function F(e, t, n, r, i) {
	let a = k(e), o = "", s = "", c = "", l = [];
	for (let e = -30; e < 1640;) {
		let u = n * (.7 + a() * .9), d = t * (.35 + a() * .8) * (1.15 - Math.min(.5, Math.abs(e - 1120) / 1300)), f = a() > .5 ? u * .2 : 0;
		o += `M${A(e)} 0V${A(-d * .8)}H${A(e + f)}V${A(-d)}H${A(e + u - f / 2)}V0Z`, a() > .55 && (o += `M${A(e + u * .6)} ${A(-d)}v${A(-8 - a() * 16)}h1.6V${A(-d)}Z`);
		let p = i * 1.9, m = i * 2.3;
		for (let t = -d * .8 + i * 2; t < -i; t += m) {
			let n = a() < r;
			for (let o = e + i; o < e + u - i * 1.6; o += p) if (a() < .3 && (n = a() < r), n) {
				let e = `M${A(o)} ${A(t)}h${A(i * 1.2)}v${A(i)}h${A(-i * 1.2)}Z`;
				a() < .16 ? c += e : s += e;
			}
		}
		l.push([
			e,
			u,
			d
		]), e += u + (a() > .7 ? 5 : 0);
	}
	return {
		mass: o,
		warm: s,
		cold: c,
		tops: l
	};
}
var te = {
	css: "\n[data-race=\"0\"]{--sign:\"Bahnschrift\",\"DIN Alternate\",\"Segoe UI\",system-ui,sans-serif;--title:600 2.6em/1.05 var(--sign);--title-space:.02em;--label:600 1em/1.25 var(--sign);--name:600 .96em/1.18 var(--sign);--round:3px;--small:4px;--shape:polygon(0 0,calc(100% - 13px) 0,100% 13px,100% 100%,13px 100%,0 calc(100% - 13px));--mark:polygon(25% 4%,75% 4%,100% 50%,75% 96%,25% 96%,0 50%);\n--bg:#0d1015;--ink:#e9edf1;--ink2:#a9b4bf;--edge:#ffffff1a;--edge2:#ffffff3d;--hair:#ffffff17;--cloth:#1fb8a4;--need:#ff9a6b;--need-ink:#ffb48f;--well:#07090d}\n[data-race=\"0\"] .plate .art{margin-top:0!important}[data-race=\"0\"] .b .art{width:5.7em;height:5.7em}[data-race=\"0\"] .b.main .art{width:7.6em;height:7.6em}[data-race=\"0\"] .u .art{width:4.1em;height:4.1em}\n[data-race=\"0\"][data-state=\"0\"]{--bg:#121317;--bed:#1a1b20;--card:#212228;--now:#28282e;--accent:#ffb454;--line:#7d6748;--line-strong:#c99650;--lit:#ffd79a;--up:#ffcb80;--chosen:linear-gradient(#8b6331,#5e421f);--chosen-ink:#fff6e8;--hero-ink:#ffcb80;--metal:linear-gradient(#8a7a64,#3f3a36);--hero:linear-gradient(#ffd79a,#9a6a30);--glass:linear-gradient(160deg,#33343b,#24252b 60%,#2f2822)}\n[data-race=\"0\"][data-state=\"1\"]{--bg:#090c12;--bed:#0f141c;--card:#141b25;--now:#18222e;--accent:#7fe9ff;--line:#33687a;--line-strong:#5cb9d0;--lit:#c4f6ff;--up:#8feaff;--chosen:linear-gradient(#1f7288,#14495a);--chosen-ink:#f0fdff;--hero-ink:#8feaff;--metal:linear-gradient(#7fe9ff,#24586a);--hero:linear-gradient(#e8fcff,#3aa6c2);--glass:linear-gradient(160deg,#1c2a38,#111a24 60%,#152431)}\n[data-race=\"0\"][data-state=\"2\"]{--bg:#0b0714;--bed:#130c20;--card:#1a112b;--now:#231538;--accent:#ff7dbb;--line:#7c3a72;--line-strong:#e0589f;--lit:#ffd0e8;--up:#ff9dcd;--need:#ffb454;--need-ink:#ffcb80;--chosen:linear-gradient(#b32f78,#6d1d57);--chosen-ink:#fff2f9;--hero-ink:#8feaff;--metal:linear-gradient(#ff4fa3,#4b3a9a);--hero:linear-gradient(#d8f8ff,#ff4fa3);--glass:linear-gradient(160deg,#2f1a4a,#1b1030 60%,#33163f)}\n",
	scene: function(e) {
		let t = ee[e], n = F(31, 175, 46, t.awake * .7, 2.6), r = F(77, 120, 82, t.awake, 4.2), i = k(5 + e), a = "", o = "";
		r.tops.forEach(([n, r, s], c) => {
			if (!t.signs.length || i() > (e === 2 ? .62 : .36) || s < 45) return;
			let l = t.signs[Math.floor(i() * t.signs.length)], u = Math.min(s - 16, 26 + i() * 42), d = n + r * (i() > .5 ? .14 : .78);
			a += `<g stroke="${l}" fill="none"><rect x="${A(d)}" y="${A(-s + 11)}" width="9" height="${A(u)}" stroke-width="1.6" fill="${l}" fill-opacity=".16"/><path stroke-width="1.7" d="${Array.from({ length: Math.floor(u / 9) }, (e, t) => `M${A(d + 2.5)} ${A(-s + 17 + t * 9)}h4${(c + t) % 3 ? `m-4 3h${(c + t) % 2 ? 4 : 2.4}` : "v3h-4"}`).join("")}"/></g>`, o += `<rect x="${A(d - 3)}" y="0" width="15" height="${A(u * 1.1)}" fill="${l}" opacity=".2"/>`;
		});
		let s = "";
		if (e) for (let e = 0; e < 120; e++) {
			let e = i() * 1700, t = i() * 260, n = 8 + i() * 16;
			s += `M${A(e)} ${A(t)}l${A(-n * .2)} ${A(n)}`;
		}
		return `<svg viewBox="0 0 1600 300" preserveAspectRatio="xMidYMax slice"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${t.sky[0]}"/><stop offset=".55" stop-color="${t.sky[1]}"/><stop offset="1" stop-color="${t.sky[2]}"/></linearGradient><linearGradient id="q" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${t.wet}" stop-opacity=".55"/><stop offset="1" stop-color="${t.wet}"/></linearGradient><filter id="g" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="4"/></filter></defs>
<rect width="1600" height="300" fill="url(#s)"/><g transform="translate(0 236)"><path d="${n.mass}" fill="${t.far}"/><path d="${n.warm}" fill="${j}" opacity=".5"/><path d="${n.cold}" fill="${M}" opacity=".5"/><g stroke="${t.near}" transform="translate(0 -52)"><path d="M0 0H1600" stroke-width="5"/><path stroke-width="4" d="M90 0V46M390 0V46M690 0V46M990 0V46M1290 0V46"/></g><path d="${r.mass}" fill="${t.near}"/><path d="${r.warm}" fill="${j}" opacity=".85"/><path d="${r.cold}" fill="${M}" opacity=".85"/><g filter="url(#g)" opacity=".9">${a}</g>${a}
<g transform="scale(1 -.55)"><path d="${r.mass}" fill="${t.near}"/><path d="${r.warm}" fill="${P}" opacity=".4"/></g>${o}<rect width="1600" height="64" fill="url(#q)"/></g>${s ? `<path d="${s}" stroke="#cfe8f8" opacity=".14"/>` : ""}</svg>`;
	},
	window: function(e) {
		let t = [
			3,
			9,
			21
		][e], n = [
			16,
			5,
			11,
			1,
			19,
			8,
			14,
			2,
			10,
			17,
			4,
			13,
			7,
			20,
			0,
			9,
			18,
			6,
			12,
			3,
			15
		], r = [
			j,
			j,
			N
		][e];
		return `<svg viewBox="0 0 30 46"><path fill="#1a1e26" stroke="${[
			"#8a7355",
			M,
			N
		][e]}" stroke-width="1.6" d="M3 45V9H9V2H27V45Z"/>${Array.from({ length: 21 }, (i, a) => {
			let o = n.indexOf(a) < t;
			return `<rect x="${7 + a % 3 * 6.4}" y="${11 + Math.floor(a / 3) * 4.7}" width="4" height="2.7" fill="${o ? a % 4 == 1 && e ? M : r : "#39404c"}"/>`;
		}).join("")}</svg>`;
	}
};
// tools/techtree/page/plan.ts
function ne(e, t, n) {
	let r = e.races.find((e) => e.id === t) ?? e.races[0], i = e.nodes, a = Object.values(i).filter((e) => e.race === r.id && (n || e.status === "game")), o = new Set(a.map((e) => e.id)), s = (t) => (n ? e.plan.moves[t] : void 0) ?? i[t].home, c = (t) => {
		let a = n ? e.plan.needs[t] : void 0;
		if (!a) return i[t].needs;
		let o = r.spine.indexOf(t);
		return [...o > 0 && i[t].needs.includes(r.spine[o - 1]) ? [r.spine[o - 1]] : [], ...a];
	}, l = (e) => {
		let t = s(e);
		return t && t !== e ? [t, ...c(e).filter((e) => e !== t)] : c(e);
	}, u = (t) => {
		let a = i[t];
		if (!n || a.status === "planned") return "";
		if (s(t) !== a.home) return `today in the ${i[a.home].name}`;
		let o = e.plan.needs[t];
		if (!o || a.status !== "game") return "";
		let c = a.needs.filter((e) => typeof e != "string" || !r.spine.includes(e)).map((e) => typeof e == "string" ? i[e].name : e.map((e) => i[e].name).join(" or "));
		return c.length ? `today needs only the ${c.join(" and the ")}` : o.some((e) => typeof e != "string") ? "today needs neither" : "today needs nothing more";
	}, d = (e) => e.flatMap((e) => typeof e == "string" ? [e] : [...e]), f = /* @__PURE__ */ new Map(), p = (e) => {
		let t = f.get(e);
		if (t !== void 0) return t;
		f.set(e, 0);
		let n = r.spine.indexOf(e), i = n;
		if (n < 0) {
			i = 0;
			for (let t of l(e)) i = Math.max(i, typeof t == "string" ? p(t) : Math.min(...t.map(p)));
		}
		return f.set(e, i), i;
	}, m = (e) => {
		let t = /* @__PURE__ */ new Set(), n = (e) => {
			!t.has(e) && i[e] && (t.add(e), d(l(e)).forEach(n));
		};
		return n(e), t;
	}, h = a.filter((e) => e.kind === "unit" || e.kind === "hero" || e.kind === "upgrade"), g = a.filter((e) => e.kind === "building"), _ = (e, t) => c(e).filter((n) => typeof n != "string" || n !== s(e) && !(r.spine.includes(n) && r.spine.indexOf(n) <= t)), v = (e, t) => {
		let n = /* @__PURE__ */ new Map();
		for (let r of h) {
			if (s(r.id) !== e || p(r.id) !== t) continue;
			let i = _(r.id, t), a = JSON.stringify(i), o = n.get(a);
			o || n.set(a, o = {
				needs: i,
				units: [],
				upgrades: []
			}), (r.kind === "upgrade" ? o.upgrades : o.units).push(r.id);
		}
		let r = (e) => (i[e].status === "game" ? 0 : i[e].status === "coming" ? 2 : 4) + +(i[e].kind === "hero");
		for (let e of n.values()) e.units.sort((e, t) => r(e) - r(t)), e.upgrades.sort((e, t) => r(e) - r(t));
		return [...n.values()].sort((e, t) => e.needs.length - t.needs.length);
	}, y = (e) => e.groups.reduce((e, t) => e + t.units.length * 2 + t.upgrades.length, 0);
	return {
		race: r,
		bands: r.spine.map((e, t) => {
			let n = v(e, t), i = n.length ? [{
				building: e,
				as: "spine",
				groups: n
			}] : [], a = [], o = [];
			for (let n of g) {
				if (n.id === e) continue;
				let i = p(n.id), s = v(n.id, t);
				i === t && !r.spine.includes(n.id) ? o.push({
					building: n.id,
					as: "plate",
					groups: s
				}) : s.length && a.push({
					building: n.id,
					as: "later",
					groups: s
				});
			}
			let s = (e) => +!!d(c(e.building)).some((e) => !r.spine.includes(e));
			return o.sort((e, t) => +(y(t) > 0) - (y(e) > 0) || y(t) - y(e) || s(e) - s(t)), {
				stage: t,
				spine: e,
				blocks: [
					...i,
					...a,
					...o
				]
			};
		}),
		shown: o,
		before: l,
		way: m,
		today: u,
		homeOf: s,
		stageOf: p,
		nameOf: (e) => i[e]?.name ?? e
	};
}
// tools/techtree/page/style.ts
var re = "\n:host{display:block;container-type:inline-size}\n*{box-sizing:border-box;min-width:0}\n.tt,.card{--sans:\"Segoe UI\",system-ui,sans-serif;font:16px/1.45 var(--sans);color:var(--ink);-webkit-font-smoothing:antialiased}\n.tt{position:relative;background:var(--bg);overflow:clip}\n@container (min-width:1750px){.tt{font-size:18px}}@container (min-width:2300px){.tt{font-size:20.5px}}\nh2,h3,p,dl,dd{margin:0}button{font:inherit;color:inherit;cursor:pointer;border:0;background:none;padding:0;text-align:inherit}\n.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}\n:focus-visible{outline:2px solid var(--accent);outline-offset:3px}\n.ic{display:block;width:100%;height:100%;overflow:visible}.i-team{fill:var(--cloth)}\n\n/* ---- the head */\nheader{position:relative;isolation:isolate;padding:1.6em 1.7em 1.5em;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:.9em 2em;align-items:end;min-height:13.5em}\n.scene{position:absolute;inset:0;z-index:-1;overflow:hidden}.scene svg{position:absolute;inset:0;width:100%;height:100%}\n.scene::after{content:\"\";position:absolute;inset:0;background:linear-gradient(90deg,color-mix(in srgb,var(--bg) 90%,transparent),color-mix(in srgb,var(--bg) 72%,transparent) 17%,transparent 42%),linear-gradient(transparent 55%,var(--bg))}\nh2{font:var(--title);letter-spacing:var(--title-space,0);text-shadow:0 2px 16px var(--bg),0 0 3px var(--bg)}\n.stamp{color:var(--ink2);font-size:.875em;margin-top:.25em;text-shadow:0 0 6px var(--bg),0 0 3px var(--bg)}.warn{color:var(--up)}\n.switches{display:flex;gap:1.1em;align-items:center;justify-content:flex-end;align-self:start}\n.races{display:flex;background:color-mix(in srgb,var(--bg) 90%,transparent);border:1px solid var(--edge);border-radius:var(--round)}\n.race{padding:.5em 1.1em;font:var(--label);color:var(--ink2);border-radius:var(--round)}.race:hover{color:var(--ink)}\n.race[aria-pressed=true]{background:var(--chosen);color:var(--chosen-ink)}\n.plans{display:flex;align-items:center;gap:.6em;font-size:.95em;padding:.4em .8em;background:color-mix(in srgb,var(--bg) 90%,transparent);border:1px solid var(--edge);border-radius:var(--round)}\n.plans i{width:2.3em;height:1.2em;border:1px solid var(--ink2);border-radius:1em;position:relative}.plans i::after{content:\"\";position:absolute;left:.18em;top:.16em;width:.75em;height:.75em;border-radius:50%;background:var(--ink2);transition:transform .16s}\n.plans[aria-checked=true] i{background:var(--chosen);border-color:var(--accent)}.plans[aria-checked=true] i::after{transform:translateX(1.05em);background:var(--chosen-ink)}\n.states{grid-column:1/-1;display:flex;gap:.7em;justify-content:flex-end}\n.state{display:flex;gap:.75em;align-items:center;padding:.45em 1em .45em .5em;background:color-mix(in srgb,var(--bg) 90%,transparent);border:1px solid var(--edge);border-radius:var(--round);color:var(--ink2);transition:border-color .15s,color .15s}\n.state:hover{border-color:var(--accent);color:var(--ink)}.state[aria-pressed=true]{border-color:var(--accent);color:var(--ink);box-shadow:inset 0 0 0 1px var(--accent)}\n.state b{display:block;font:var(--label);line-height:1.2}.state small{font-size:.84em;color:var(--ink2);white-space:nowrap}.window{width:2.1em;height:3em;flex:none}.window svg{width:100%;height:100%;display:block}\n.state:not([aria-pressed=true]) .window{opacity:.62}\n\n/* ---- the left side */\n.body{display:grid;grid-template-columns:16.4em minmax(0,1fr);gap:0 1.1em;padding:.4em 1.7em 0;align-items:start}\n.rest{display:grid;grid-template-columns:repeat(auto-fit,minmax(17em,1fr));gap:0 1.6em;font-size:.94em;padding-top:.6em}\naside{font-size:.94em;padding-top:.6em}:is(aside,.rest) section{padding:.8em 1em .85em;border-top:1px solid var(--edge);border-radius:2px}aside section:first-child,.rest section{border-top:0}\n:is(aside,.rest) h3{font:var(--label);font-size:1.16em;color:var(--ink);display:flex;gap:.55em;align-items:center;margin-bottom:.4em}:is(aside,.rest) h3 i{width:1.5em;height:1.5em;flex:none}\n:is(aside,.rest) p{color:var(--ink2);text-wrap:pretty}.now{background:var(--now);border:1px solid var(--edge)!important}.mechanic{cursor:default;transition:background .15s}.mechanic:hover,.mechanic:focus-visible{background:var(--now)}\n.figures{display:grid;grid-template-columns:1fr 1fr;gap:0 1.3em;margin-top:.55em}.figures>div{display:flex;justify-content:space-between;align-items:baseline;gap:.2em .8em;padding:.22em 0;border-bottom:1px solid var(--hair)}\n.figures.wide{grid-template-columns:minmax(0,1fr)}.figures.wide>div{flex-wrap:wrap}.figures dt{color:var(--ink2)}.figures dd{text-align:right;margin-left:auto}.figures b{font-weight:650;font-variant-numeric:tabular-nums;white-space:nowrap}.figures small{color:var(--ink2);font-size:.92em;line-height:1.3}.figures dd small{display:block}:is(aside,.rest) .figures{margin-top:.4em;gap:0}:is(aside,.rest) .figures>div{padding:.16em 0}:is(aside,.rest) .figures.wide>div{flex-wrap:nowrap}:is(aside,.rest) dt{color:var(--ink)}:is(aside,.rest) dd{flex:none}\n.up{color:var(--up)!important}.was{display:block;font-size:.88em;color:var(--ink2);white-space:nowrap}\n\n/* ---- the tree */\n.tree{position:relative;isolation:isolate;--narrow:0;padding-bottom:1em}\n.lines{position:absolute;inset:0;pointer-events:none}.lines svg{display:block;overflow:visible}\n.line,.halo{fill:none;stroke-linejoin:round}.halo{stroke:var(--bed);stroke-width:6}.line{stroke:var(--line);stroke-width:1.8}.line.spine{stroke-width:4;stroke:var(--line-strong)}\n.line.needs{stroke:var(--need);stroke-width:1.8;stroke-dasharray:1 5;stroke-linecap:round;stroke-width:2.6}.end{fill:var(--line-strong)}.end.needs{fill:var(--need)}\n.line.lit{stroke:var(--lit);stroke-width:3.2;filter:drop-shadow(0 0 5px var(--lit))}.line.lit.spine{stroke-width:5}.end.lit{fill:var(--lit)}.or circle{fill:var(--bed);stroke:var(--need);stroke-width:1.5}.or text{text-anchor:middle;font:600 .84em var(--sans);fill:var(--need-ink)}\n.lighting .lines>svg>g:first-child{opacity:.35}\n.band{position:relative;display:grid;grid-template-columns:10.2em minmax(0,1fr);gap:0 2.8em;padding:2.5em .7em 2.4em .7em;background:var(--bed);border:1px solid var(--edge);border-bottom-width:0;}\n.band:last-of-type{border-bottom-width:1px}.band:nth-of-type(even){background:var(--bed)}.lines{z-index:1}.spine,.field{position:relative;z-index:2}\n.spine{display:flex;flex-direction:column;align-items:center}.stage{position:absolute;top:-2.05em;left:0;font:var(--label);font-size:.95em;color:var(--ink2)}\n.field{display:flex;flex-wrap:wrap;gap:2.4em 1.5em;align-items:flex-start;align-content:flex-start}\n.block{display:flex;gap:.6em;align-items:flex-start;max-width:100%}.groups{display:flex;gap:1em .8em;align-items:flex-start;flex-wrap:wrap}\n.group{position:relative;display:flex;gap:.9em;padding:1.45em 0 0;align-items:flex-start}.group.more{padding:1.45em .7em .7em;border:1.5px dashed color-mix(in srgb,var(--need) 60%,transparent);border-radius:var(--round)}\n.with{position:absolute;top:-.72em;left:.6em;padding:0 .45em;background:var(--bed);color:var(--need-ink);font-size:.84em;line-height:1.4;white-space:nowrap}\n.units{display:flex;gap:1em .55em;flex-wrap:wrap}.upgrades{display:grid;grid-auto-flow:column;grid-template-rows:repeat(var(--rows),auto);gap:.5em .9em}\n\n.node{position:relative;display:flex;transition:opacity .15s}.node:focus-visible{outline:0}.node:focus-visible .plate,.node.a:focus-visible{filter:brightness(1.35) drop-shadow(0 0 4px var(--accent))}\n.plate{position:relative;display:grid;place-items:center;flex:none;clip-path:var(--shape);background:var(--metal);isolation:isolate;transition:filter .15s}.plate::before{content:\"\";position:absolute;inset:var(--rim,2px);z-index:-1;clip-path:var(--shape);background:var(--glass)}\n.node:hover .plate{filter:brightness(1.18)}.foot{position:relative;display:flex;flex-direction:column;align-items:center;text-align:center;background:var(--bed);padding:.32em .15em .3em;line-height:1.2}\n.name{font:var(--name);text-wrap:balance}.strength{display:grid;justify-items:center;font-size:.84em;color:var(--ink2);font-variant-numeric:tabular-nums;margin-top:.18em;white-space:nowrap}.vs{display:flex;gap:.65em}.unseen{visibility:hidden;height:0;overflow:hidden}.v{display:inline-flex;align-items:center;gap:.25em}.v i{display:inline-flex;font-style:normal}.gl{width:.8em;height:.8em;fill:currentColor;opacity:.75}.tri{font-size:.7em}\n.b{flex-direction:column;align-items:center;width:7.6em}.b .foot{width:max-content;max-width:8.2em}.b .plate{width:7.5em;height:8.5em;--rim:2.5px}.b .art{width:5.1em;height:5.1em;margin-top:1.5em}.b .name{font-size:1.02em}\n.b.main{width:10.2em}.b.main .plate{width:9.8em;height:11.4em;--rim:3.5px}.b.main .art{width:6.7em;height:6.7em;margin-top:2em}.b.main .name{font-size:1.14em}.b.main .foot{max-width:12.4em}\n.unit{min-width:6.2em;display:flex;flex-direction:column;align-items:center}.u{flex-direction:column;align-items:center;width:100%}.u .plate{width:4.9em;height:5.4em}.u .art{width:3.7em;height:3.7em;margin-top:.75em}\n.u.hero .plate{width:5.5em;height:6em;--rim:4px;background:var(--hero)}.u.hero .art{width:4.2em;height:4.2em}.painted{overflow:hidden}.art.painted{width:100%!important;height:100%!important;margin:0!important;clip-path:var(--shape);transform:scale(.93)}.pic canvas{width:100%;height:100%;display:block;object-fit:cover}\n.tag{font-size:.82em;line-height:1.3;color:var(--ink2);border:1px solid var(--hair);border-radius:3px;padding:0 .4em;margin-top:.15em}.tag.now-else{border:0;padding:0;max-width:9.4em;color:var(--need-ink);text-wrap:balance}.tag.hero{color:var(--hero-ink);border-color:currentColor}\n.has{display:flex;gap:.3em;margin-top:.45em;background:var(--bed)}.a{width:1.75em;height:1.75em;border-radius:var(--small);background:var(--well);border:1.5px solid var(--edge2);place-items:center;display:grid}.a:hover{border-color:var(--accent)}.a .art{width:1.12em;height:1.12em}.a .art.painted{border-radius:var(--small);clip-path:none;transform:none}\n.learn{position:absolute;right:-.3em;bottom:-.3em;width:.85em;height:.85em;background:var(--bed);border-radius:50%;padding:.1em}.learn .ic path{fill:var(--need-ink)}\n.r{align-items:center;gap:.55em;width:max-content;max-width:11.4em;text-align:left}.r .plate{width:2.7em;height:2.7em;clip-path:var(--mark);--rim:2px}.r .plate::before{clip-path:var(--mark);background:var(--well)}.r .art{width:1.36em;height:1.36em}.r .foot{align-items:flex-start;text-align:left;padding:.1em 0}.r .name{font-size:.9em}\n.pips{display:flex;gap:.3em;margin-top:.15em}.pip{display:inline-flex;gap:.35em;align-items:center;font-size:.82em;line-height:1.25;color:var(--ink2);border:1px solid var(--edge2);border-radius:3px;padding:0 .4em}.pip i{font-style:normal;color:var(--need-ink)}\n.again{display:flex;flex-direction:column;align-items:center;width:5em;font-size:.94em}.again .plate{width:4.2em;height:4.8em;opacity:1;filter:saturate(.55)}.again .art{width:2.9em;height:2.9em;margin-top:.8em}.again .foot{color:var(--ink2);font-size:.9em}\n.letter{font:var(--title);font-size:1.7em;line-height:1;color:var(--ink2);display:grid;place-items:center;height:100%}\n.node.planned .plate,.node.coming .plate{background:repeating-linear-gradient(45deg,var(--ink2) 0 5px,transparent 5px 9px)}.node.planned .plate::before,.node.coming .plate::before{background:var(--well)}.node.planned .art,.node.coming .art{opacity:.6;filter:saturate(.35)}.node.planned .name,.node.coming .name{color:var(--ink2)}\n.a.planned,.a.coming{border-style:dashed}.a .letter{font-size:.95em}.r .letter{font-size:1.1em}\n.lighting .node:not(.lit),.lighting .again:not(.lit){opacity:.24}.lighting .group.more:not(.lit){border-color:color-mix(in srgb,var(--need) 22%,transparent)}.lighting .group.more:not(.lit) .with{opacity:.4}.lighting .lit .plate{filter:brightness(1.12)}.lighting .self .plate{filter:brightness(1.25) drop-shadow(0 0 7px var(--lit))}.lighting .self .name{text-decoration:underline;text-decoration-color:var(--lit);text-underline-offset:.25em}\n\nfooter{display:flex;flex-wrap:wrap;gap:.4em 1.8em;padding:.9em 1.7em 1.4em 21.95em;font-size:.875em;color:var(--ink2);align-items:center}.k{display:inline-flex;gap:.5em;align-items:center}.k .l{width:2em;height:0;border-top:2px solid var(--line)}.k .l.needs{border-top:3px dotted var(--need)}.k .l.later{width:1em;height:1em;border:1.5px dashed var(--ink2)}footer ul{margin:.3em 0;padding-left:1.2em}\n\n/* ---- the card */\n.card{position:fixed;z-index:50;width:25.5em;max-width:calc(100vw - 16px);max-height:calc(100vh - 16px);overflow:auto;background:var(--card);border:1px solid var(--accent);border-radius:var(--round);box-shadow:0 14px 44px #000b,inset 0 1px #ffffff14;pointer-events:none}.card[hidden]{display:none}.card.pinned{pointer-events:auto}\n.card .in{padding:1em 1.1em 1.05em;display:grid;gap:.6em}.film{display:block;width:100%;aspect-ratio:16/9;border-radius:6px;background:#0006;object-fit:cover}.close{display:none;position:absolute;right:.35em;top:.2em;width:1.7em;height:1.7em;font-size:1.3em;line-height:1;text-align:center;color:var(--ink2);border-radius:4px}.pinned .close{display:block}.close:hover{color:var(--ink)}\n.top{display:flex;gap:.9em;align-items:center;padding-right:1.4em}.top h3{font:var(--name);font-size:1.4em;line-height:1.15}.pic{display:block;flex:none}.big{width:4.6em;height:4.6em;padding:.35em;background:var(--well);border:1px solid var(--edge2);border-radius:var(--round)}.big.painted{padding:0;overflow:hidden}.big .letter{font-size:2.2em}\n.role{color:var(--ink2);font-size:.9em;margin-top:.1em}.price{display:flex;flex-wrap:wrap;gap:.2em .85em;margin-top:.3em}.res{display:inline-flex;align-items:center;gap:.3em}.res i{width:1.1em;height:1.1em}.res b{font-weight:650;font-variant-numeric:tabular-nums}\n.line-text,.card .line{stroke:none;filter:none;font-size:1.03em;text-wrap:pretty}.about{color:var(--ink2);font-size:.94em;text-wrap:pretty}.card .figures{margin:0;font-size:.94em}.card .figures:not(.wide) dd{flex:none}.card .wide dd{flex:1 1 58%}.card .wide .was{display:inline;margin-left:.5em}.mark{color:var(--need-ink);font-size:.94em}.source{color:var(--ink2);font-size:.86em}\n.levels{border-collapse:collapse;font-size:.88em;width:100%;font-variant-numeric:tabular-nums}.levels th,.levels td{text-align:right;padding:.16em .3em;border-bottom:1px solid var(--hair);font-weight:400}.levels thead th{color:var(--ink2)}.levels :is(th,td):first-child{text-align:left}.levels :is(th,td):last-child{text-align:left;padding-left:.8em}\n.ranks{display:grid;gap:.35em}.rank{display:flex;gap:.8em;align-items:baseline;border-top:1px solid var(--hair);padding-top:.35em}.rank .num{width:1.4em;font:var(--name);color:var(--accent)}.rank .num:empty{display:none}.rank .price{margin:0}.rank small{color:var(--need-ink);font-size:.9em}\n.abilities{display:grid;gap:.5em;border-top:1px solid var(--hair);padding-top:.55em}.ability{display:flex;gap:.7em;font-size:.94em;line-height:1.35}.ability small{color:var(--ink2);font-size:.93em}.small{width:2em;height:2em;padding:.3em;background:var(--well);border:1px solid var(--edge2);border-radius:var(--small);margin-top:.15em}.small.painted{padding:0;overflow:hidden}.from{color:var(--need-ink);font-size:.93em}\n.row{display:grid;grid-template-columns:6.2em minmax(0,1fr);gap:.6em;font-size:.94em;align-items:baseline}.label{color:var(--ink2)}.chips{display:flex;flex-wrap:wrap;gap:.25em .8em}.chip{display:inline-flex;align-items:center;gap:.35em;text-decoration:underline;text-decoration-color:var(--edge2);text-underline-offset:.2em}.chip:hover{text-decoration-color:var(--accent)}.tiny{width:1.25em;height:1.25em}.tiny .letter{display:none}.tiny:has(.letter){display:none}.tiny.painted{border-radius:3px;overflow:hidden}.either{display:inline-flex;gap:.5em;flex-wrap:wrap}.either em{color:var(--need-ink);font-style:normal}\n\n/* ---- narrow: the tree hangs on a line at the left */\n@container (max-width:1080px){.body{grid-template-columns:minmax(0,1fr)}aside,.rest{order:2;display:grid;grid-template-columns:repeat(auto-fit,minmax(17em,1fr));gap:0 1em;margin-top:1.5em}.rest{display:none}footer{padding-left:2em}}\n@container (max-width:759px){\nheader{grid-template-columns:minmax(0,1fr);padding:1.1em 1em 1em;gap:.9em}.switches{justify-content:flex-start;flex-wrap:wrap;gap:.6em;order:2}.title{order:1}.states{order:3;gap:.4em}.state{flex:1;flex-direction:column;gap:.25em;padding:.45em .3em;text-align:center}.state b{font-size:.95em}.window{height:2.5em}\n.state small{white-space:normal;font-size:.82em;line-height:1.25;display:block}.body{padding:.4em .5em 0}footer{padding:.9em 1em 1.4em}\n.tree{--narrow:1}.band{display:block;padding:2.3em .6em 1.4em}.spine{align-items:flex-start;margin-bottom:1.5em}.stage{left:3.3em;top:-1.75em}.node{scroll-margin-top:3.5em}.b.main{flex-direction:row;width:auto;gap:.9em;align-items:center}.b.main .plate{width:6em;height:7em}.b.main .art{width:4.1em;height:4.1em;margin-top:1.2em}.b.main .foot{align-items:flex-start;text-align:left}\n.field{padding-left:2.5em;gap:1.7em;display:grid}.block{flex-direction:column;gap:.5em}.block>.b{flex-direction:row;width:auto;gap:.8em}.block>.b .plate{width:4.9em;height:5.6em}.block>.b .art{width:3.4em;height:3.4em;margin-top:.9em}.block>.b .foot{align-items:flex-start;text-align:left}.again{flex-direction:row;width:auto;gap:.7em}.again .plate{width:3.2em;height:3.7em}.again .art{width:2.2em;height:2.2em}\n.b .strength{justify-items:start}.group{flex-direction:column}.groups{padding-left:.6em}.upgrades{grid-auto-flow:row;grid-template-rows:none}\n.card.sheet{left:0;right:0;top:auto;bottom:0;width:auto;max-width:none;max-height:68vh;border-width:1px 0 0;border-radius:12px 12px 0 0}}\n@media (prefers-reduced-motion:reduce){*{transition:none!important}}\n", I = [te, T], ie = "<svg class=\"gl\" viewBox=\"0 0 16 16\" aria-hidden=\"true\"><path d=\"M8 14.6 1.9 8.3A3.9 3.9 0 0 1 8 3.6a3.9 3.9 0 0 1 6.1 4.7Z\"/></svg>", ae = "<svg class=\"gl\" viewBox=\"0 0 16 16\" aria-hidden=\"true\"><path d=\"M14.6 1.4 13.9 5 7.2 11.7 9 13.5l-1.2 1.1-2.3-2.3-2.7 2.7-1.8-1.8 2.7-2.7L1.4 8.2l1.1-1.2 1.8 1.8L11 2.1Z\"/></svg>", oe = 0;
function se(e, a, s = {}) {
	let u = a, d = "", p, m = [], h = "", _ = !1, v = 0, y = 0, b = s.races ?? u.races.map((e) => e.id), x = {
		race: b.includes(s.race ?? -1) ? s.race : b[b.length - 1],
		state: s.state ?? 0,
		planned: s.planned ?? !1
	}, S = e.appendChild(document.createElement("div")), C = S.attachShadow({ mode: "open" }), w = `tt-card-${++oe}`;
	s.wide && (S.style.cssText = "width:100vw;margin-left:calc(50% - 50vw)");
	let T = r("div", { cls: "tt" }), E = r("div", {
		cls: "card",
		id: w,
		role: "region",
		"aria-label": "Values",
		hidden: !0
	});
	C.append(r("style", {}, re), r("style", {}, I.map((e) => e.css).join("\n")), T, E);
	let D = (e) => [...T.querySelectorAll(e)], k = (e) => u.nodes[e], A = (e, i) => {
		let a = k(e), o = r("span", { cls: `pic ${i}` }), s = (x.planned && a.comingLooks || a.looks)?.[x.state] || a.icon;
		if (s === a.icon && a.picture && u.pictures[a.picture]) {
			let e = document.createElement("canvas");
			n(e, u.pictures[a.picture], 192), o.append(e), o.classList.add("painted");
		} else s ? o.innerHTML = t(u, s) : o.append(r("span", { cls: "letter" }, a.name.replace(/^The /, "")[0]));
		return o;
	}, j = () => ({
		data: u,
		plan: p,
		state: x.state,
		planned: x.planned,
		go: rt,
		portrait: A
	}), M = (e) => {
		let t = p.today(e);
		return [k(e).status !== "game" && r("span", { cls: "tag" }, k(e).status === "planned" ? "planned" : "not offered yet"), t && r("span", { cls: "tag now-else" }, t)];
	}, N = (e) => {
		let t = k(e), n = p.today(e);
		return `${t.name}, ${t.role}${t.status === "game" ? "" : ", planned"}${n && `, ${n}`}`;
	}, P = (e, t, ...n) => r("button", {
		type: "button",
		cls: `node ${t} ${k(e).status}`,
		"data-id": e,
		"aria-label": N(e),
		"aria-expanded": "false"
	}, ...n), ee = (e) => {
		let t = (t) => k(e).figures.find((e) => e.key === t)?.value, n = (e) => i(Math.round(e * 10) / 10), a = (e, i) => {
			let a = t(e);
			if (!a) return null;
			let s = o(a, x.state);
			return r("span", { cls: s ? "v up" : "v" }, r("i", { html: i }), n(a[x.state]), s && r("i", { cls: "tri" }, s));
		}, s = (e, i) => {
			let a = t(e);
			return a ? r("span", { cls: "v" }, r("i", { html: i }), a.map(n).reduce((e, t) => t.length > e.length ? t : e), r("i", { cls: "tri" }, "▲")) : null;
		};
		return r("span", { cls: "strength" }, r("span", {
			cls: "vs unseen",
			"aria-hidden": "true"
		}, s("health", ie), s("damage", ae)), r("span", { cls: "vs" }, a("health", ie), a("damage", ae)));
	}, F = (e, t = "") => P(e, `b ${t}`, r("span", { cls: "plate" }, A(e, "art")), r("span", { cls: "foot" }, r("span", { cls: "name" }, k(e).name), M(e), ee(e))), te = (e) => r("div", { cls: "unit" }, P(e, k(e).kind === "hero" ? "u hero" : "u", r("span", { cls: "plate" }, A(e, "art")), r("span", { cls: "foot" }, r("span", { cls: "name" }, k(e).name), k(e).kind === "hero" && r("span", { cls: "tag hero" }, "Hero"), M(e), ee(e))), k(e).has.some((e) => k(e)) && r("div", { cls: "has" }, k(e).has.filter((e) => k(e)).map((e) => P(e, "a", A(e, "art"), k(e).learn && r("i", {
		cls: "learn",
		html: t(u, "lock")
	}))))), se = (e) => {
		let t = k(e), n = t.ranks ?? [];
		return P(e, "r", r("span", { cls: "plate" }, A(e, "art")), r("span", { cls: "foot" }, r("span", { cls: "name" }, t.name), M(e), n.length > 1 && r("span", { cls: "pips" }, n.map((t, i) => r("span", {
			cls: "pip",
			title: t.stage > p.stageOf(e) ? `Stage ${l[t.stage]}` : ""
		}, l[i], t.stage > p.stageOf(e) && (i === 0 || n[i - 1].stage < t.stage) && r("i", {}, `stage ${l[t.stage]}`))))));
	}, L = (e) => e.map((e) => typeof e == "string" ? k(e).name : e.map((e) => k(e).name).join(" or ")).join(" and "), R = (e) => r("div", {
		cls: e.needs.length ? "group more" : "group",
		"data-needs": e.needs.flat().join(" ")
	}, e.needs.length > 0 && r("span", { cls: "with" }, `with the ${L(e.needs)}`), e.units.length > 0 && r("div", { cls: "units" }, e.units.map(te)), e.upgrades.length > 0 && r("div", {
		cls: "upgrades",
		style: `--rows:${Math.min(4, Math.ceil(e.upgrades.length / Math.ceil(e.upgrades.length / 4)))}`
	}, e.upgrades.map(se))), z = (e) => r("div", {
		cls: `block as-${e.as}`,
		"data-block": e.building
	}, e.as === "plate" ? F(e.building) : e.as === "later" ? r("span", {
		cls: "again",
		"data-again": e.building
	}, r("span", { cls: "plate" }, A(e.building, "art")), r("span", { cls: "foot" }, `from the ${k(e.building).name}`)) : null, e.groups.length > 0 && r("div", { cls: "groups" }, e.groups.map(R)));
	function ce() {
		let e = p.race, t = u.from, n = t.time ? new Date(t.time).toLocaleString("en-GB", {
			day: "numeric",
			month: "short",
			hour: "2-digit",
			minute: "2-digit"
		}) : "";
		return r("header", {}, r("div", {
			cls: "scene",
			html: I[x.race].scene(x.state),
			"aria-hidden": "true"
		}), r("div", { cls: "title" }, r("h2", {}, e.name), r("p", { cls: "stamp" }, t.commit ? `Values of ${n}, version ${t.commit.slice(0, 8)}` : n ? `Values of ${n}` : "Values of this folder, as it lies here", d && r("span", { cls: "warn" }, ` · ${d}`))), r("div", { cls: "switches" }, b.length > 1 && r("div", {
			cls: "races",
			role: "group",
			"aria-label": "Race"
		}, b.map((e) => r("button", {
			type: "button",
			cls: "race",
			"aria-pressed": String(e === x.race),
			onclick: () => H({ race: e })
		}, u.races.find((t) => t.id === e).name.replace(/^The /, "")))), r("button", {
			type: "button",
			cls: "plans",
			role: "switch",
			"aria-checked": String(x.planned),
			onclick: () => H({ planned: !x.planned })
		}, r("i"), "Planned")), r("div", {
			cls: "states",
			role: "group",
			"aria-label": "State of the city"
		}, e.states.map((e, t) => r("button", {
			type: "button",
			cls: "state",
			"data-film": e.name,
			"aria-pressed": String(t === x.state),
			onclick: () => H({ state: t })
		}, r("span", {
			cls: "window",
			html: I[x.race].window(t),
			"aria-hidden": "true"
		}), r("span", {}, r("b", {}, e.name), r("small", {}, t ? `${i(e.share)}% of the map` : "How it begins"))))));
	}
	function B() {
		let e = p.race, n = e.states[x.state], a = (e) => `+${i(e)}%`, o = (e, t, n) => r("div", {}, r("dt", {}, e, r("small", {}, ` (${t})`)), r("dd", {}, n));
		return r("aside", { "aria-label": "What only this race has" }, r("section", { cls: "now" }, r("h3", {}, n.name), x.state === 0 ? r("p", {}, `How everybody begins. With enough of the map you rise to ${e.states[1].name}, then to ${e.states[2].name}.`) : [r("p", {}, `Hold ${i(n.share)}% of the map for ${n.hold} seconds, with a finished ${k(n.building).name}. Below ${i(n.leave)}% for ${n.fall} seconds you lose it again.`), r("dl", { cls: "figures wide" }, o("Health", `heroes ${a(n.heroHealth)}`, r("b", { cls: "up" }, a(n.health))), o("Damage", `heroes ${a(n.heroDamage)}`, r("b", { cls: "up" }, a(n.damage))))]), e.mechanics.map((e) => r("section", {
			cls: "mechanic",
			tabindex: "0",
			"data-film": e.name,
			"data-nodes": e.nodes.join(" ")
		}, r("h3", {}, r("i", { html: t(u, e.icon) }), e.name), r("p", {}, e.text), r("dl", { cls: "figures wide" }, e.figures.map((e) => r("div", {}, r("dt", {}, e.label, e.note && r("small", {}, ` (${e.note})`)), r("dd", {}, c(e, x.state))))))));
	}
	function le() {
		return r("div", {
			cls: "tree",
			role: "group",
			"aria-label": `Tech tree of ${p.race.name}`
		}, r("div", {
			cls: "lines",
			"aria-hidden": "true"
		}), p.bands.map((e, t) => r("section", {
			cls: "band",
			"data-stage": String(t),
			"aria-label": `Stage ${l[t]}`
		}, r("div", { cls: "spine" }, r("span", { cls: "stage" }, `Stage ${l[t]}`), F(e.spine, "main")), r("div", { cls: "field" }, e.blocks.map(z)))));
	}
	let ue = () => r("footer", {}, r("span", { cls: "k" }, r("i", { cls: "l opens" }), "opens or makes"), r("span", { cls: "k" }, r("i", { cls: "l needs" }), "is needed as well"), x.state > 0 && r("span", { cls: "k up" }, `▲ higher than in ${p.race.states[0].name}`), x.planned && r("span", { cls: "k" }, r("i", { cls: "l later" }), "planned, or not offered yet"), x.planned && Object.values(u.nodes).some((e) => e.race === x.race && e.comingLooks) && r("span", { cls: "k" }, "Some pictures already show how it is going to look."), r("span", { cls: "k" }, "Point at anything for its values; a click or a tap keeps them open."), u.unread.length > 0 && r("details", {}, r("summary", {}, `${u.unread.length} not read`), r("ul", {}, u.unread.map((e) => r("li", {}, e)))));
	function V() {
		let e = C.activeElement?.dataset.id;
		Y(!0), p = ne(u, x.race, x.planned), T.dataset.race = String(x.race), T.dataset.state = String(x.state), T.dataset.planned = String(x.planned), E.dataset.race = T.dataset.race, E.dataset.state = T.dataset.state, T.replaceChildren(ce(), r("div", { cls: "body" }, B(), r("div", { cls: "main-side" }, le(), r("div", { cls: "rest" }))), ue()), e && D(`[data-id="${e}"]`)[0]?.focus({ preventScroll: !0 }), U();
	}
	function H(e) {
		let t = C.activeElement?.textContent;
		Object.assign(x, e), V(), s.onView?.({ ...x }), t && D("header button").find((e) => e.textContent === t)?.focus({ preventScroll: !0 });
	}
	function de() {
		for (let e of D(".field")) {
			let t = [...e.children], n = e.clientWidth, r = parseFloat(getComputedStyle(e).columnGap) || 0, i = [];
			for (let e of t) {
				let t = e.getBoundingClientRect().width, a = i.find((e) => e.used + r + t <= n);
				a ? (a.used += r + t, a.of.push(e)) : i.push({
					used: t,
					of: [e]
				});
			}
			i.flatMap((e) => e.of).forEach((e, t) => {
				e.style.order = String(t);
			});
		}
	}
	function et(e) {
		let t = T.querySelector("aside"), n = T.querySelector(".rest");
		if (t.append(...n.children), getComputedStyle(n).display !== "none") for (; t.children.length > 2 && t.offsetHeight > e.offsetHeight + 60;) n.prepend(t.lastElementChild);
	}
	function U() {
		let e = T.querySelector(".tree");
		if (!e || !e.clientWidth) return;
		de(), et(e);
		let t = e.getBoundingClientRect(), n = (e) => {
			let n = e.getBoundingClientRect();
			return {
				x: n.x - t.x,
				y: n.y - t.y,
				w: n.width,
				h: n.height
			};
		}, r = (e) => {
			let t = n(e);
			return t.y + t.h;
		}, i = (e) => p.before(e).flat(), a = getComputedStyle(e).getPropertyValue("--narrow").trim() === "1", o = parseFloat(getComputedStyle(e).fontSize), s = 0;
		m = O({
			narrow: a,
			bands: [...e.querySelectorAll(".band")].map((e, t) => {
				let c = e.querySelector(".node.main"), l = c.querySelector(".plate"), u = n(e.querySelector(".field")), d = [];
				s = a ? u.x + .5 * o : (n(l).x + n(l).w + u.x) / 2;
				let f = [...e.querySelectorAll(".block")].map((e) => {
					let t = n(e), a = [
						"plate",
						"spine",
						"later"
					].find((t) => e.classList.contains(`as-${t}`)), o = e.querySelector(":scope > .node, :scope > .again"), s = e.dataset.block, c = d.findIndex((e) => Math.abs(e[0] - t.y) < 4);
					return c < 0 && (c = d.push([t.y, t.y + t.h]) - 1), d[c][1] = Math.max(d[c][1], t.y + t.h), {
						id: s,
						as: a,
						box: t,
						plate: o && n(o.querySelector(".plate")),
						foot: o ? r(o) : 0,
						row: c,
						needs: a === "plate" ? i(s) : [],
						groups: [...e.querySelectorAll(".group")].map((e) => ({
							box: n(e),
							needs: (e.dataset.needs ?? "").split(" ").filter(Boolean),
							items: [...e.querySelectorAll(".node.u, .node.r")].map((e) => ({
								id: e.dataset.id,
								plate: n(e.querySelector(".plate")),
								upgrade: e.classList.contains("r")
							}))
						}))
					};
				});
				return {
					spine: c.dataset.id,
					box: n(e),
					plate: n(l),
					foot: r(c),
					needs: t ? i(c.dataset.id) : [],
					either: t ? p.before(c.dataset.id).flatMap((e) => typeof e == "string" ? [] : [...e]) : [],
					blocks: f,
					rows: d
				};
			}),
			shaft: s,
			gap: 2.4 * o
		});
		let c = (e, t) => `<path class="halo" d="${e.d}"/><path class="line ${e.kind}" data-l="${t}" d="${e.d}"/>${e.end ? `<circle class="end ${e.kind}" data-l="${t}" cx="${e.end[0]}" cy="${e.end[1]}" r="3.2"/>` : ""}`, l = (e) => e.or ? `<g class="or" transform="translate(${e.or[0]} ${e.or[1]})"><circle r="${o * .78}"/><text y="${o * .27}">or</text></g>` : "";
		e.querySelector(".lines").innerHTML = `<svg width="${e.clientWidth}" height="${e.clientHeight}"><g>${m.map(c).join("")}</g><g class="over"></g>${m.map(l).join("")}</svg>`, h && W(h);
	}
	function W(e, t) {
		let n = T.querySelector(".tree"), r = t ? new Set(t) : p.way(e);
		n.classList.add("lighting");
		for (let t of D(".node")) t.classList.toggle("lit", r.has(t.dataset.id)), t.classList.toggle("self", t.dataset.id === e);
		for (let e of D(".again")) e.classList.toggle("lit", r.has(e.dataset.again) && !!e.closest(".block").querySelector(".node.lit"));
		for (let e of D(".group.more")) e.classList.toggle("lit", !!e.querySelector(".node.lit"));
		let i = n.querySelector(".over");
		if (!i) return;
		let a = t ? null : new Map([...r].map((e) => [e, new Set(p.before(e).flat())]));
		i.innerHTML = a ? m.map((e) => e.to.some((t) => r.has(t) && (a.get(t).has(e.from) || e.kind === "spine")) && r.has(e.from) ? `<path class="line lit ${e.kind}" d="${e.d}"/>${e.end ? `<circle class="end lit" cx="${e.end[0]}" cy="${e.end[1]}" r="4"/>` : ""}` : "").join("") : "";
	}
	function G() {
		T.querySelector(".tree")?.classList.remove("lighting"), D(".lit, .self").forEach((e) => e.classList.remove("lit", "self"));
		let e = T.querySelector(".over");
		e && (e.innerHTML = "");
	}
	let tt = () => matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth", K = () => T.clientWidth < 760;
	function q(e, t = !1) {
		clearTimeout(v);
		let n = D(`.node[data-id="${e}"]`)[0];
		n && k(e) && (D("[aria-expanded=\"true\"], [aria-describedby]").forEach((e) => {
			e.setAttribute("aria-expanded", "false"), e.removeAttribute("aria-describedby");
		}), h = e, _ = t, n.setAttribute("aria-expanded", "true"), n.setAttribute("aria-describedby", w), E.replaceChildren(r("button", {
			type: "button",
			cls: "close",
			"aria-label": "Close",
			onclick: () => Y(!0)
		}, "×"), g(j(), e)), E.className = `card${t ? " pinned" : ""}${K() ? " sheet" : ""}`, E.hidden = !1, W(e), J(n), t && K() && n.scrollIntoView({
			block: "start",
			behavior: tt()
		}));
	}
	function nt(e) {
		let t = e.dataset.film, n = f(u, t);
		n && !_ && (clearTimeout(v), h = "", E.replaceChildren(r("div", { cls: "in" }, r("h3", {}, t), n)), E.className = "card", E.hidden = !1, J(e));
	}
	function J(e) {
		if (K()) {
			E.style.cssText = "";
			return;
		}
		E.style.cssText = `font-size:${getComputedStyle(T).fontSize};left:0;top:0`;
		let t = e.getBoundingClientRect(), n = E.offsetWidth, r = E.offsetHeight, i = document.documentElement.clientWidth, a = innerHeight, o = D(".node.lit, .again.lit").map((e) => e.getBoundingClientRect()), s = (e, t, n) => Math.max(8, Math.min(e, n - t - 8)), c = [
			[t.right + 14, t.top - 20],
			[t.left - n - 14, t.top - 20],
			[t.left + t.width / 2 - n / 2, t.bottom + 12],
			[t.left + t.width / 2 - n / 2, t.top - r - 12]
		].map(([e, c]) => {
			let l = s(e, n, i), u = s(c, r, a), d = (e) => Math.max(0, Math.min(l + n, e.right) - Math.max(l, e.left)) * Math.max(0, Math.min(u + r, e.bottom) - Math.max(u, e.top));
			return {
				X: l,
				Y: u,
				cost: d(t) * 50 + o.reduce((e, t) => e + d(t), 0)
			};
		}).reduce((e, t) => t.cost < e.cost ? t : e);
		E.style.left = `${c.X}px`, E.style.top = `${c.Y}px`;
	}
	function Y(e = !1) {
		clearTimeout(v);
		let t = () => {
			h = "", _ = !1, E.hidden = !0, D("[aria-expanded=\"true\"]").forEach((e) => {
				e.setAttribute("aria-expanded", "false"), e.removeAttribute("aria-describedby");
			}), G();
		};
		e ? t() : _ || (v = window.setTimeout(t, 110));
	}
	function rt(e) {
		let t = D(`.node[data-id="${e}"]`)[0];
		t && (t.scrollIntoView({
			block: "nearest",
			behavior: tt()
		}), t.focus({ preventScroll: !0 }), q(e, !0));
	}
	let X = (e) => e.target?.closest?.(".node") ?? null, Z = (e) => e.target?.closest?.(".mechanic") ?? null, Q = (e) => e.target?.closest?.("[data-film]") ?? null, $ = !1, it = (e) => {
		if (e.pointerType === "touch" || _ || $) return;
		let t = X(e), n = Z(e), r = Q(e);
		r && !K() && nt(r), t ? t.dataset.id === h ? clearTimeout(v) : (clearTimeout(v), v = window.setTimeout(() => q(t.dataset.id), h ? 0 : 60)) : n && W("", n.dataset.nodes.split(" "));
	};
	T.addEventListener("pointerover", it), T.addEventListener("pointermove", (e) => {
		$ && (e.movementX || e.movementY) && ($ = !1, it(e));
	}), T.addEventListener("pointerout", (e) => {
		if (e.pointerType === "touch" || _ || $) return;
		let t = e.relatedTarget;
		Q(e) && Q(e) !== t?.closest?.("[data-film]") && Y(!0), X(e) && !t?.closest?.(".node") ? Y() : Z(e) && !t?.closest?.(".mechanic") && G();
	}), T.addEventListener("focusin", (e) => {
		let t = X(e), n = Z(e);
		t?.matches(":focus-visible") && t.dataset.id !== h ? q(t.dataset.id) : n?.matches(":focus-visible") && (Y(!0), W("", n.dataset.nodes.split(" ")));
	}), T.addEventListener("focusout", (e) => {
		!_ && !(e.relatedTarget && C.contains(e.relatedTarget)) && Y(), Z(e) && G();
	}), T.addEventListener("click", (e) => {
		let t = X(e);
		t ? _ && h === t.dataset.id ? Y(!0) : q(t.dataset.id, !0) : _ && !e.target.closest("header, footer") && Y(!0);
	});
	let at = (e) => {
		$ = !0, e.key === "Escape" && h && Y(!0);
	}, ot = (e) => {
		_ && !e.composedPath().includes(S) && Y(!0);
	}, st = (e) => {
		if (h && !K() && !e.composedPath().includes(E)) {
			let e = D(`.node[data-id="${h}"]`)[0];
			e && J(e);
		}
	};
	addEventListener("keydown", at), addEventListener("pointerdown", ot), addEventListener("scroll", st, {
		passive: !0,
		capture: !0
	});
	let ct = new ResizeObserver(() => {
		cancelAnimationFrame(y), y = requestAnimationFrame(U);
	});
	return V(), ct.observe(T), document.fonts?.ready.then(() => U()), {
		update(e, t = "") {
			let n = e.from.commit === u.from.commit && t === d;
			if (u = e, d = t, !n || !e.from.commit) {
				let e = _ ? h : "";
				V(), e && k(e) && q(e, !0);
			}
		},
		view: () => ({ ...x }),
		destroy() {
			ct.disconnect(), cancelAnimationFrame(y), clearTimeout(v), removeEventListener("keydown", at), removeEventListener("pointerdown", ot), removeEventListener("scroll", st, { capture: !0 }), S.remove();
		}
	};
}
// tools/techtree/page/everyone.ts
var L = document.getElementById("tree"), R = "techtree", z = new URLSearchParams(location.search), ce = (() => {
	try {
		return JSON.parse(localStorage.getItem(R) || "{}");
	} catch {
		return {};
	}
})(), B = {};
z.has("race") && (B.race = Number(z.get("race"))), z.has("state") && (B.state = Number(z.get("state"))), z.has("planned") && (B.planned = z.get("planned") !== "0");
try {
	let e = await (await fetch("data.json", { cache: "no-cache" })).json();
	e.from = {
		...e.from,
		time: document.querySelector("meta[name=updated]")?.content ?? ""
	};
	let t = await fetch("clips/list.json", { cache: "no-cache" }).then((e) => e.ok ? e.json() : {}, () => ({}));
	e.clips = Object.fromEntries(Object.entries(t).map(([e, t]) => [e, `clips/${e}.mp4?${t}`])), L.replaceChildren(), se(L, e, {
		wide: !0,
		...ce,
		...B,
		onView(e) {
			try {
				localStorage.setItem(R, JSON.stringify(e));
			} catch {}
		}
	});
} catch {
	L.textContent = "The values did not arrive. Please load the page again.";
}
