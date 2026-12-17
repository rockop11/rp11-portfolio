// Contornos de "RP" (Geist Bold), un path por contorno, agrupados por letra,
// para animar una estela por contorno con pathLength normalizado.
const GLYPHS = [
  [
    "M74.0 0.0V-710.0H385.0Q463.0 -710.0 520.3 -684.0Q577.6 -658.0 608.9 -610.4Q640.2 -562.8 640.2 -498.0Q640.2 -448.8 619.8 -410.7Q599.4 -372.6 563.8 -348.8Q528.2 -325.0 482.4 -318.8L478.8 -328.4Q549.8 -328.4 587.0 -297.5Q624.2 -266.6 629.0 -203.6L646.6 0.0H491.8L478.6 -179.6Q475.8 -220.6 453.4 -240.1Q431.0 -259.6 377.4 -259.6H226.0V0.0Z",
    "M226.0 -387.4H367.8Q423.2 -387.4 453.7 -412.9Q484.2 -438.4 484.2 -485.0Q484.2 -532.6 453.3 -557.4Q422.4 -582.2 363.4 -582.2H226.0Z",
  ],
  [
    "M651.0 0.0V-710.0H935.4Q1063.4 -710.0 1135.7 -648.2Q1208.0 -586.4 1208.0 -478.2Q1208.0 -406.6 1175.3 -354.1Q1142.6 -301.6 1081.5 -273.5Q1020.4 -245.4 935.4 -245.4H803.0V0.0Z",
    "M803.0 -373.2H926.4Q986.0 -373.2 1019.0 -399.7Q1052.0 -426.2 1052.0 -478.2Q1052.0 -529.4 1019.3 -555.8Q986.6 -582.2 926.4 -582.2H803.0Z",
  ],
];

// Largo de cada capa de la estela (fracción del contorno). Apiladas con
// la misma cabeza, la opacidad acumulada se esfuma hacia la cola.
const TRAIL = [0.04, 0.09, 0.15, 0.22, 0.3];

export const HeroMark = () => (
  <svg
    viewBox="68 -716 1146 722"
    className="hero-mark"
    fill="none"
    aria-hidden="true"
  >
    {GLYPHS.flat().map((d) => (
      <path
        key={d}
        d={d}
        className="hero-mark-base"
        strokeLinejoin="round"
      />
    ))}

    <g className="hero-mark-trail">
      {GLYPHS.map((contours, glyph) =>
        contours.map((d) =>
          TRAIL.map((length) => (
            <path
              key={`${glyph}-${d}-${length}`}
              d={d}
              pathLength={1}
              strokeLinejoin="round"
              style={
                {
                  "--trail": length,
                  animationDelay: `${-glyph * 2.5}s`,
                } as React.CSSProperties
              }
            />
          )),
        ),
      )}
    </g>
  </svg>
);
