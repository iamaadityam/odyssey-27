/** A ₹1 in steel, like the real one. The ₹5 is brass. */
export default function Coin({ value = 1 }: { value?: 1 | 5 }) {
  const c =
    value === 5
      ? { face: "#d0a645", light: "#ecd08a", dark: "#7d5c17" }
      : { face: "#bfc3c5", light: "#eceeee", dark: "#666c70" };

  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="49" fill={c.dark} />
      <circle cx="50" cy="49.2" r="48.2" fill={c.light} />
      <circle cx="50" cy="50" r="46.8" fill={c.face} />
      <circle
        cx="50"
        cy="50"
        r="42"
        fill="none"
        stroke={c.dark}
        strokeOpacity=".55"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeDasharray="0 4.4"
      />
      {[
        { dy: 0.9, fill: c.light },
        { dy: 0, fill: c.dark },
      ].map(({ dy, fill }) => (
        <g key={fill} fill={fill} transform={`translate(0 ${dy})`}>
          <text
            x="50"
            y="36"
            textAnchor="middle"
            fontSize="19"
            fontWeight="700"
          >
            ₹
          </text>
          <text
            x="50"
            y="72"
            textAnchor="middle"
            fontSize="44"
            fontWeight="700"
          >
            {value}
          </text>
          <text
            x="50"
            y="84.5"
            textAnchor="middle"
            fontSize="8.5"
            fontWeight="600"
          >
            2027
          </text>
          {[1, -1].map((side) => (
            <g
              key={side}
              transform={`translate(50 0) scale(${side} 1)`}
            >
              <path
                d="M22 74C31 66 33 54 28 42"
                fill="none"
                stroke={fill}
                strokeWidth="1.5"
              />
              {[
                [28, 42, -10],
                [31, 50, 40],
                [30.5, 51, -50],
                [30, 60, 52],
                [29, 61, -38],
                [26, 69, 66],
              ].map(([x, y, r]) => (
                <path
                  key={`${x}${y}`}
                  transform={`translate(${x} ${y}) rotate(${r})`}
                  d="M0 0C-3-3-2.6-7 0-9.5C2.6-7 3-3 0 0Z"
                />
              ))}
            </g>
          ))}
        </g>
      ))}
    </svg>
  );
}
