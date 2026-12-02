/*
 * Landing hero art: "one order flowing through the business". An isometric, hand-drawn SVG of an L-shaped
 * conveyor on a low platform. One parcel rides it past six stations of AlgoSuite (sales, warehouse,
 * delivery, invoice, payment, ledger); each station lights up and posts a small notification as it passes.
 * Only theme tokens are used (the .hi-* classes in globals.css) and every movement is plain CSS, driven by
 * one cycle length (--hi-cycle) so the parcel, the chips and the lights stay in step. With
 * prefers-reduced-motion the scene is a still frame: the parcel parked at the ledger, "LEDGER UPDATED".
 */
import type { CSSProperties, ReactNode } from 'react';

// ---------------------------------------------------------------------------------------------
// Isometric helpers
// ---------------------------------------------------------------------------------------------

const C = 0.866; // cos 30deg
const S = 0.5; // sin 30deg
type Pt = [number, number];
type Iso = (x: number, y: number, z?: number) => Pt;

const r1 = (n: number) => Math.round(n * 10) / 10;
const r2 = (n: number) => Math.round(n * 100) / 100;
const pt = (p: Pt) => `${r1(p[0])} ${r1(p[1])}`;
const poly = (pts: Pt[]) => `M${pts.map(pt).join('L')}Z`;

/** x runs down and to the right, y down and to the left, z straight up. Lengths along x and y are kept. */
const makeIso =
    (ox: number, oy: number): Iso =>
    (x, y, z = 0) => [ox + (x - y) * C, oy + (x + y) * S - z];

const I: Iso = makeIso(262, 92); // the platform
const P: Iso = makeIso(0, 0); // the parcel, drawn around its own origin and moved along the belt

/** Coordinate systems for drawing flat artwork on the three visible faces of a box. */
const faceY = (iso: Iso, x: number, y: number, ztop: number) => {
    const [tx, ty] = iso(x, y, ztop);
    return `matrix(${C} ${S} 0 1 ${r2(tx)} ${r2(ty)})`;
};
const faceX = (iso: Iso, x: number, y: number, ztop: number) => {
    const [tx, ty] = iso(x, y, ztop);
    return `matrix(${C} ${-S} 0 1 ${r2(tx)} ${r2(ty)})`;
};
const faceTop = (iso: Iso, x: number, y: number, z: number) => {
    const [tx, ty] = iso(x, y, z);
    return `matrix(${C} ${S} ${-C} ${S} ${r2(tx)} ${r2(ty)})`;
};
/** Flat on the floor, reading along -y (up and to the right), letters standing towards -x. */
const floorAlongY = (iso: Iso, x: number, y: number, z: number) => {
    const [tx, ty] = iso(x, y, z);
    return `matrix(${C} ${-S} ${C} ${S} ${r2(tx)} ${r2(ty)})`;
};

function Box({ iso = I, x, y, z = 0, w, d, h, className }: { iso?: Iso; x: number; y: number; z?: number; w: number; d: number; h: number; className?: string }) {
    const top = poly([iso(x, y, z + h), iso(x + w, y, z + h), iso(x + w, y + d, z + h), iso(x, y + d, z + h)]);
    const left = poly([iso(x, y + d, z), iso(x + w, y + d, z), iso(x + w, y + d, z + h), iso(x, y + d, z + h)]);
    const right = poly([iso(x + w, y, z), iso(x + w, y + d, z), iso(x + w, y + d, z + h), iso(x + w, y, z + h)]);
    return (
        <g className={`hi-box${className ? ` ${className}` : ''}`}>
            <path className="hi-l" d={left} />
            <path className="hi-r" d={right} />
            <path className="hi-t" d={top} />
        </g>
    );
}

/** An upright cylinder (coins, drums), seen from above. */
function Cylinder({ x, y, z = 0, rad, h, bands = 0 }: { x: number; y: number; z?: number; rad: number; h: number; bands?: number }) {
    const [px, py] = I(x, y, z + h);
    const rx = r1(rad * 1.2247);
    const ry = r1(rad * 0.7071);
    const band = (f: number) => `M${r1(px - rx)} ${r1(py + h * f)}A${rx} ${ry} 0 0 0 ${r1(px + rx)} ${r1(py + h * f)}`;
    return (
        <g>
            <path className="hi-l hi-cyl" d={`M${r1(px - rx)} ${r1(py)}V${r1(py + h)}A${rx} ${ry} 0 0 0 ${r1(px + rx)} ${r1(py + h)}V${r1(py)}Z`} />
            {bands > 0 ? <path className="hi-cyl-ln" d={Array.from({ length: bands }, (_, i) => band((i + 1) / (bands + 1))).join('')} /> : null}
            <ellipse className="hi-t hi-cyl" cx={r1(px)} cy={r1(py)} rx={rx} ry={ry} />
            <ellipse className="hi-ln" cx={r1(px)} cy={r1(py)} rx={r1(rx * 0.6)} ry={r1(ry * 0.6)} />
        </g>
    );
}

/** A small deterministic scatter so LEDs blink out of step without any random numbers at render. */
function blink(k: number): CSSProperties {
    return { animationDuration: `${2.2 + ((k * 37) % 19) / 10}s`, animationDelay: `-${((k * 53) % 29) / 10}s` };
}

const rise = (n: number): CSSProperties => ({ ['--hi-d' as string]: `${0.15 + n * 0.12}s` });
const vars = (v: Record<string, string | number>) => v as CSSProperties;

// ---------------------------------------------------------------------------------------------
// The track and the timetable
// ---------------------------------------------------------------------------------------------

/** Belt centre lines (platform units). Leg one runs along x at y = BY, leg two along y at x = BX. */
const BY = 100;
const BX = 300;
const BW = 24; // belt width
const BH = 7; // belt height
const START = 4;
const END = 418;
const LEG1 = BX - START;
const PATH_LEN = LEG1 + (END - BY);
const RIDE = `M${pt(I(START, BY, BH))}L${pt(I(BX, BY, BH))}L${pt(I(BX, END, BH))}`;
/** Distance along the ride (iso keeps lengths along x and y, so this is also the on-screen length). */
const along = (x: number, y: number) => (y <= BY ? x - START : LEG1 + (y - BY));

/**
 * When the parcel reaches each station, as a fraction of the cycle. These MUST match the stops in
 * `@keyframes hi-ride` in globals.css (it rests at each station for 0.07 of the cycle).
 */
/** The order number on the screen, the invoice and the first notification (built so the token linter does not read "#1042" as a hex colour). */
const ORDER = `#${1042}`;

const ARRIVE = [0.08, 0.23, 0.38, 0.56, 0.71, 0.86];

type Station = {
    key: string;
    label: string;
    chip: string;
    /** where the belt passes the station */
    at: Pt;
    /** the chip's anchor on the model, in platform units */
    top: [number, number, number];
    /** the light that answers when the parcel arrives */
    led: [number, number, number];
    model: ReactNode;
};

// ---------------------------------------------------------------------------------------------
// Platform and belt
// ---------------------------------------------------------------------------------------------

/** The slab is an L: a strip behind leg one and a wing under leg two. */
const SX0 = -16;
const SX1 = 330;
const SY0 = 0;
const SY1 = 126; // front of the first strip
const WX0 = 182; // back of the wing
const WY1 = 438; // front of the wing
const SLAB = 14;

function Platform() {
    const top = poly([I(SX0, SY0), I(SX1, SY0), I(SX1, WY1), I(WX0, WY1), I(WX0, SY1), I(SX0, SY1)]);
    const frontA = poly([I(SX0, SY1), I(WX0, SY1), I(WX0, SY1, -SLAB), I(SX0, SY1, -SLAB)]);
    const frontB = poly([I(WX0, WY1), I(SX1, WY1), I(SX1, WY1, -SLAB), I(WX0, WY1, -SLAB)]);
    const side = poly([I(SX1, SY0), I(SX1, WY1), I(SX1, WY1, -SLAB), I(SX1, SY0, -SLAB)]);
    const grid: string[] = [];
    for (let x = SX0 + 20; x < SX1; x += 20) grid.push(`M${pt(I(x, SY0))}L${pt(I(x, x > WX0 ? WY1 : SY1))}`);
    for (let y = SY0 + 20; y < WY1; y += 20) grid.push(`M${pt(I(y < SY1 ? SX0 : WX0, y))}L${pt(I(SX1, y))}`);
    return (
        <g className="hi-box hi-slab">
            <path className="hi-l" d={frontA} />
            <path className="hi-l" d={frontB} />
            <path className="hi-r" d={side} />
            <path className="hi-t" d={top} />
            <path className="hi-grid" d={grid.join('')} />
            <g transform={faceY(I, SX0, SY1, 0)}>
                <text className="hi-tx hi-slab-tx" x={12} y={9.4}>
                    ALGOSUITE · ONE ORDER, ONE RECORD
                </text>
            </g>
        </g>
    );
}

function BeltOne() {
    const y0 = BY - BW / 2;
    const rails = `M${pt(I(START - 6, y0 + 3, BH))}L${pt(I(BX + BW / 2 - 3, y0 + 3, BH))}M${pt(I(START - 6, y0 + BW - 3, BH))}L${pt(I(BX - BW / 2 + 3, y0 + BW - 3, BH))}`;
    return (
        <g>
            <Box x={START - 6} y={y0} w={BX + BW / 2 - START + 6} d={BW} h={BH} className="hi-belt" />
            <path className="hi-roll" d={rails} />
        </g>
    );
}

function BeltTwo() {
    const x0 = BX - BW / 2;
    const y1 = END + 8;
    const rails = `M${pt(I(x0 + 3, BY + BW / 2 - 3, BH))}L${pt(I(x0 + 3, y1, BH))}M${pt(I(x0 + BW - 3, BY - BW / 2 + 3, BH))}L${pt(I(x0 + BW - 3, y1, BH))}`;
    return (
        <g>
            <Box x={x0} y={BY + BW / 2} w={BW} d={y1 - BY - BW / 2} h={BH} className="hi-belt" />
            <path className="hi-roll" d={rails} />
        </g>
    );
}

// ---------------------------------------------------------------------------------------------
// Stations. Leg one stations sit behind the belt (smaller y), leg two stations inside the L (smaller x),
// so the belt and the parcel are always in front of them.
// ---------------------------------------------------------------------------------------------

function Sales() {
    const x = 30, y = 34, w = 50, d = 30, h = 18;
    const mx = 36, my = 42, mw = 34, mh = 30;
    return (
        <g>
            <Box x={x} y={y} w={w} d={d} h={h} />
            <g transform={faceY(I, x, y + d, h)}>
                <path className="hi-ln" d={`M5 6h${w - 22}M5 10h${w - 30}`} />
                <circle className="hi-led" cx={w - 7} cy={7} r={1.6} style={blink(1)} />
            </g>
            {/* receipt printer with its paper */}
            <Box x={64} y={y + 4} z={h} w={14} d={12} h={6} />
            <Box x={68} y={y + 9} z={h + 6} w={7} d={1} h={9} className="hi-paper" />
            {/* the order screen */}
            <Box x={50} y={my + 1} z={h} w={6} d={4} h={6} />
            <Box x={mx} y={my} z={h + 6} w={mw} d={4} h={mh} />
            <g transform={faceY(I, mx, my + 4, h + 6 + mh)}>
                <rect className="hi-screen" x={2.5} y={2.5} width={mw - 5} height={mh - 5} rx={1.2} />
                <text className="hi-scr hi-scr-s" x={5.5} y={9.6}>ORDER</text>
                <text className="hi-scr" x={5.5} y={18.4}>{ORDER}</text>
                <path className="hi-scr-ln" d="M5.5 22h14M5.5 24.6h9" />
                <rect className="hi-scr-ok" x={22} y={20.5} width={7} height={4.6} rx={0.8} />
            </g>
        </g>
    );
}

function Warehouse() {
    const x = 120, y = 30, w = 60, d = 30;
    const levels = [0, 21, 42];
    const post = (px: number, py: number) => <Box x={px} y={py} w={2.4} d={2.4} h={46} />;
    const crate = (cx: number, cy: number, cz: number, cw: number, cd: number, ch: number) => (
        <g key={`${cx}-${cz}`}>
            <Box x={cx} y={cy} z={cz} w={cw} d={cd} h={ch} className="hi-crate" />
            <g transform={faceTop(I, cx, cy, cz + ch)}>
                <path className="hi-ln" d={`M${cw / 2} 0v${cd}`} />
            </g>
            <g transform={faceY(I, cx, cy + cd, cz + ch)}>
                <rect className="hi-ln" x={cw / 2 - 3} y={3} width={6} height={4} />
            </g>
        </g>
    );
    return (
        <g>
            {post(x, y)}
            {post(x + w - 2.4, y)}
            <Box x={x} y={y} z={levels[0]} w={w} d={d} h={2} />
            {crate(x + 4, y + 6, 2, 15, 20, 14)}
            {crate(x + 22, y + 6, 2, 15, 20, 14)}
            {crate(x + 40, y + 8, 2, 13, 18, 11)}
            <Box x={x} y={y} z={levels[1]} w={w} d={d} h={2} />
            {crate(x + 6, y + 6, 23, 16, 20, 13)}
            {crate(x + 36, y + 6, 23, 16, 20, 13)}
            <Box x={x} y={y} z={levels[2]} w={w} d={d} h={2} />
            {crate(x + 22, y + 7, 44, 14, 18, 11)}
            {post(x, y + d - 2.4)}
            {post(x + w - 2.4, y + d - 2.4)}
        </g>
    );
}

function Truck() {
    const y = 36, d = 26;
    const bx = 206, bw = 48, cx = bx + bw + 2, cw = 20;
    return (
        <g>
            <Box x={bx} y={y} z={6} w={cx + cw - bx} d={d} h={4} />
            <Box x={bx} y={y} z={10} w={bw} d={d} h={30} />
            <g transform={faceY(I, bx, y + d, 40)}>
                <path className="hi-ln" d={`M4 5h${bw - 8}M4 25h${bw - 8}`} />
                <rect className="hi-ln" x={6} y={10} width={11} height={10} />
                <path className="hi-ln" d="M6 13.5h11M11.5 10v3.5" />
                <text className="hi-tx hi-tx-s" x={21} y={17.4}>NEXT DAY</text>
            </g>
            <g transform={faceX(I, bx + bw, y + d, 40)}>
                <path className="hi-ln" d={`M${d / 2} 2v26`} />
            </g>
            {/* cab */}
            <Box x={cx} y={y + 2} z={10} w={cw} d={d - 4} h={14} />
            <Box x={cx} y={y + 2} z={24} w={cw - 7} d={d - 4} h={9} />
            <g transform={faceY(I, cx, y + d - 2, 33)}>
                <path className="hi-glass" d={`M2.5 2h${cw - 12}v5.5h-${cw - 12}z`} />
            </g>
            <g transform={faceX(I, cx + cw - 7, y + d - 2, 33)}>
                <rect className="hi-glass" x={2.5} y={1.8} width={d - 9} height={5.4} />
            </g>
            <g transform={faceX(I, cx + cw, y + d - 2, 24)}>
                <path className="hi-ln" d={`M4 7h${d - 12}`} />
                <circle className="hi-led" cx={4} cy={3.6} r={1.4} style={blink(2)} />
                <circle className="hi-led" cx={d - 8} cy={3.6} r={1.4} style={blink(2)} />
            </g>
            {/* wheels on the near side */}
            <g transform={faceY(I, bx, y + d, 10)}>
                {[9, bw - 6, cx - bx + cw - 8].map((wx) => (
                    <g key={wx}>
                        <circle className="hi-wheel" cx={wx} cy={4} r={6} />
                        <circle className="hi-hub" cx={wx} cy={4} r={2.2} />
                    </g>
                ))}
            </g>
        </g>
    );
}

function Invoice() {
    const px = 222, py = 178, pd = 44, ph = 50;
    const sheets = [0, 1, 2, 3];
    return (
        <g>
            {/* the invoice, standing up */}
            <Box x={px} y={py} w={3} d={pd} h={ph} className="hi-paper" />
            <g transform={faceX(I, px + 3, py + pd, ph)}>
                <text className="hi-doc" x={5} y={10.5}>INV</text>
                <text className="hi-tx hi-tx-s" x={pd - 5} y={10} textAnchor="end">{ORDER}</text>
                <path className="hi-ln" d={`M5 16h${pd - 10}M5 21h${pd - 18}M5 26h${pd - 14}M5 31h${pd - 22}`} />
                <path className="hi-ln-b" d={`M5 37.5h${pd - 10}`} />
                <rect className="hi-fillx" x={pd - 17} y={40} width={12} height={4.4} />
            </g>
            {/* and its copies, in a stack */}
            {sheets.map((i) => (
                <Box key={i} x={238 + (i % 2) * 1.6} y={186 - i * 1.2} z={i * 2.4} w={30} d={36} h={2.4} className="hi-paper" />
            ))}
            <g transform={faceTop(I, 239.6, 182.4, 9.6)}>
                <path className="hi-ln" d="M5 6h20M5 11h14M5 16h18M5 21h12M5 26h20" />
            </g>
        </g>
    );
}

function Payment() {
    const tx = 234, ty = 268, tw = 30, td = 40, th = 10;
    return (
        <g>
            {/* coins */}
            <Cylinder x={214} y={276} rad={8} h={8} bands={2} />
            <Cylinder x={212} y={300} rad={8} h={16} bands={4} />
            <Cylinder x={226} y={312} rad={7} h={5} bands={1} />
            {/* card terminal */}
            <Box x={tx} y={ty} w={tw} d={td} h={th} />
            <g transform={faceTop(I, tx, ty, th)}>
                <rect className="hi-screen" x={4} y={4} width={tw - 8} height={14} rx={1.2} />
                <path className="hi-scr-ln" d="M8 9h10M8 12.5h6" />
                {Array.from({ length: 9 }, (_, i) => (
                    <rect key={i} className="hi-key" x={5 + (i % 3) * 7.4} y={22 + Math.floor(i / 3) * 5} width={5.4} height={3.4} rx={0.6} />
                ))}
            </g>
            <g transform={faceX(I, tx + tw, ty + td, th)}>
                <circle className="hi-led" cx={td - 6} cy={5} r={1.5} style={blink(5)} />
                <path className="hi-ln" d={`M5 5h${td - 18}`} />
            </g>
            {/* the card, half in the slot */}
            <Box x={tx + 8} y={ty - 1} z={th} w={14} d={2} h={14} className="hi-card" />
        </g>
    );
}

const BARS = [11, 18, 14, 27];

function Ledger() {
    const x = 226, y = 350, w = 40, d = 60;
    return (
        <g>
            {/* the books' chart: the last bar grows when the entry lands */}
            {BARS.map((h, i) => (
                <g key={i} className={i === BARS.length - 1 ? 'hi-grow' : undefined}>
                    <Box x={204} y={354 + i * 13} w={9} d={9} h={h} className={i === BARS.length - 1 ? 'hi-bar-hot' : undefined} />
                </g>
            ))}
            <Box x={x} y={y} w={w} d={d} h={3} className="hi-cover" />
            <Box x={x + 2} y={y + 2} z={3} w={w - 4} d={d / 2 - 3} h={4} className="hi-paper" />
            <Box x={x + 2} y={y + d / 2 + 1} z={3} w={w - 4} d={d / 2 - 3} h={4} className="hi-paper" />
            <g transform={faceTop(I, x + 2, y + 2, 7)}>
                <text className="hi-tx hi-tx-s" x={4} y={7}>LEDGER</text>
                <path className="hi-ln" d="M4 11h26M4 15h26M4 19h20M4 23h26" />
            </g>
            <g transform={faceTop(I, x + 2, y + d / 2 + 1, 7)}>
                <path className="hi-ln" d="M4 5h26M4 9h22M4 13h26" />
                <path className="hi-ln-b" d="M4 18h26" />
                <path className="hi-tick" d="M24 21.5l2 2 4-4.5" />
            </g>
        </g>
    );
}

const STATIONS: Station[] = [
    { key: 'sales', label: '01 SALES', chip: `ORDER ${ORDER}`, at: [55, BY], top: [53, 44, 54], led: [74, 64, 11], model: <Sales /> },
    { key: 'stock', label: '02 WAREHOUSE', chip: 'STOCK RESERVED', at: [150, BY], top: [150, 45, 47], led: [176, 60, 2], model: <Warehouse /> },
    { key: 'ship', label: '03 DELIVERY', chip: 'OUT FOR DELIVERY', at: [242, BY], top: [232, 50, 42], led: [272, 62, 13], model: <Truck /> },
    { key: 'invoice', label: '04 INVOICE', chip: 'INVOICE SENT', at: [BX, 200], top: [224, 200, 52], led: [268, 220, 8], model: <Invoice /> },
    { key: 'pay', label: '05 PAYMENT', chip: 'PAYMENT RECEIVED', at: [BX, 290], top: [240, 288, 26], led: [264, 302, 4], model: <Payment /> },
    { key: 'books', label: '06 LEDGER', chip: 'LEDGER UPDATED', at: [BX, 380], top: [240, 380, 10], led: [266, 404, 1.5], model: <Ledger /> },
];

/** Floor label for a station: across the belt from it, so the parcel never covers it, parallel to the belt. */
function FloorLabel({ s }: { s: Station }) {
    const [ax, ay] = s.at;
    const onLegOne = ay === BY;
    const transform = onLegOne ? faceTop(I, ax, BY + BW / 2 + 9, 0) : floorAlongY(I, BX + BW / 2 + 10, ay, 0);
    return (
        <g className="hi-floor" transform={transform}>
            <text className="hi-tx" x={0} y={0} textAnchor="middle">
                {s.label}
            </text>
        </g>
    );
}

/** The ink pill that pops up when the parcel arrives. Mono type, so its width follows the character count. */
const CHIP_FS = 9.5;
const CHIP_CH = CHIP_FS * 0.66; // advance of IBM Plex Mono (0.6em) plus the tracking
function Chip({ s, last }: { s: Station; last: boolean }) {
    const [ax, ay] = I(...s.top);
    const textW = s.chip.length * CHIP_CH;
    const w = r1(textW + 26 + (last ? 10 : 0));
    const h = 19;
    const cy = -h - 14;
    return (
        <g transform={`translate(${r1(ax)} ${r1(ay)})`}>
            <g className="hi-chip-s">
                <g className={last ? 'hi-chip hi-chip-last' : 'hi-chip'}>
                    <path className="hi-chip-lead" d={`M0 0V${cy + h}`} />
                    <circle className="hi-chip-pin" r={2} />
                    <rect className="hi-chip-bg" x={r1(-w / 2)} y={cy} width={w} height={h} rx={h / 2} />
                    <circle className="hi-chip-dot" cx={r1(-w / 2 + 10)} cy={cy + h / 2} r={2.6} />
                    <text className="hi-chip-tx" x={r1(-w / 2 + 17)} y={r1(cy + h / 2 + CHIP_FS * 0.36)}>
                        {s.chip}
                    </text>
                    {last ? <path className="hi-chip-tick" d={`M${r1(w / 2 - 15)} ${cy + 9.6}l2.4 2.4 4.6-5`} /> : null}
                </g>
            </g>
        </g>
    );
}

/** The flat ring on the belt that flashes around the parcel as it stops at a station. */
function Ring({ s }: { s: Station }) {
    const [cx, cy] = I(s.at[0], s.at[1], BH);
    return <ellipse className="hi-hit-ring" cx={r1(cx)} cy={r1(cy)} rx={r1(15 * 1.2247)} ry={r1(15 * 0.7071)} />;
}

/** The parcel: one small box with its tape, carried along RIDE. */
function Parcel() {
    const stops = Object.fromEntries(STATIONS.map((s, i) => [`--hi-p${i}`, `${r2((along(...s.at) / PATH_LEN) * 100)}%`]));
    return (
        <g className="hi-parcel" style={{ offsetPath: `path("${RIDE}")`, ...vars(stops) }}>
            <Box iso={P} x={-7} y={-7} w={14} d={14} h={11} className="hi-pbox" />
            <g transform={faceTop(P, -7, -7, 11)}>
                <path className="hi-tape" d="M7 0v14M0 7h14" />
            </g>
            <g transform={faceY(P, -7, 7, 11)}>
                <rect className="hi-ln" x={3} y={3} width={6} height={3.6} />
            </g>
        </g>
    );
}

// ---------------------------------------------------------------------------------------------

export function HeroIllustration({ className = '' }: { className?: string }) {
    const legOne = STATIONS.filter((s) => s.at[1] === BY);
    const legTwo = STATIONS.filter((s) => s.at[1] !== BY);
    const station = (s: Station, i: number) => (
        <g key={s.key} style={vars({ '--hi-at': ARRIVE[i] })}>
            <g className="hi-rise" style={rise(i)}>
                {s.model}
                <circle className={i === STATIONS.length - 1 ? 'hi-hit hi-hit-last' : 'hi-hit'} cx={r1(I(...s.led)[0])} cy={r1(I(...s.led)[1])} r={2.2} />
            </g>
        </g>
    );
    return (
        <div aria-hidden="true" className={`hi-light relative text-foreground ${className}`}>
            <svg viewBox="28 24 536 480" className="hi relative block h-auto w-full" role="presentation" focusable="false">
                <Platform />
                {legOne.map((s) => station(s, STATIONS.indexOf(s)))}
                <BeltOne />
                {legTwo.map((s) => station(s, STATIONS.indexOf(s)))}
                <BeltTwo />
                <path className="hi-flow" d={RIDE} />
                {STATIONS.map((s, i) => (
                    <g key={s.key} style={vars({ '--hi-at': ARRIVE[i] })}>
                        <FloorLabel s={s} />
                        <Ring s={s} />
                    </g>
                ))}
                <Parcel />
                {STATIONS.map((s, i) => (
                    <g key={s.key} style={vars({ '--hi-at': ARRIVE[i] })}>
                        <Chip s={s} last={i === STATIONS.length - 1} />
                    </g>
                ))}
            </svg>
        </div>
    );
}

export default HeroIllustration;
