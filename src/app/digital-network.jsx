const nodes = [
  [72, 132], [208, 93], [306, 184], [430, 115], [554, 166], [692, 92], [834, 151], [957, 105],
  [127, 278], [250, 329], [374, 268], [510, 346], [652, 283], [782, 363], [916, 292],
  [82, 472], [220, 535], [351, 453], [478, 567], [618, 484], [748, 567], [888, 472], [980, 563],
];

const links = [
  [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7],
  [0, 8], [1, 9], [2, 9], [2, 10], [3, 10], [3, 11], [4, 11], [4, 12], [5, 12], [5, 13], [6, 13], [6, 14], [7, 14],
  [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14],
  [8, 15], [9, 16], [9, 17], [10, 17], [11, 18], [12, 19], [13, 20], [14, 21], [14, 22],
  [15, 16], [16, 17], [17, 18], [18, 19], [19, 20], [20, 21], [21, 22],
];

export default function DigitalNetwork() {
  return (
    <div className="network-background" aria-hidden="true">
      <svg className="network-svg" viewBox="0 0 1050 680" preserveAspectRatio="xMidYMid slice">
        <g className="network-edges">
          {links.map(([from, to], index) => {
            const [x1, y1] = nodes[from];
            const [x2, y2] = nodes[to];
            const path = `M ${x1} ${y1} L ${x2} ${y2}`;

            return (
              <g key={`${from}-${to}`}>
                <path className="network-edge" d={path} />
                <path
                  className="network-signal"
                  d={path}
                  style={{ animationDelay: `${(index % 11) * -0.8}s` }}
                />
              </g>
            );
          })}
        </g>
        <g className="network-nodes">
          {nodes.map(([cx, cy], index) => (
            <circle
              className="network-node"
              cx={cx}
              cy={cy}
              r={index % 5 === 0 ? 3 : 2.2}
              key={`${cx}-${cy}`}
              style={{ animationDelay: `${(index % 8) * -0.65}s` }}
            />
          ))}
        </g>
      </svg>
    </div>
  );
}
