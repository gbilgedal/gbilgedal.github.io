const LEFT = [
  "1",
  "100",
  "00100",
  "0101001",
  "00001000",
  "101001001",
  "01000010001",
  "00101001000",
  "1001010001011",
];

const RIGHT = [
  "1",
  "011",
  "10010",
  "0010001",
  "11001000",
  "001001011",
  "10010001001",
  "01000100100",
  "0010100100011",
];

const MARK = new Set(["0,0", "2,2", "4,3", "5,7", "7,1", "8,8"]);

function Tree({ rows, className }) {
  return (
    <pre className={`tree ${className}`}>
      {rows.map((row, y) => (
        <span className="tree-row" key={y}>
          {[...row].map((bit, x) => (
            <span
              key={x}
              className={MARK.has(`${y},${x}`) ? "bit bit-v" : "bit"}
            >
              {bit}
            </span>
          ))}
        </span>
      ))}
    </pre>
  );
}

export default function ConsoleTrees() {
  return (
    <div className="trees" aria-hidden="true">
      <Tree rows={LEFT} className="tree-left" />
      <Tree rows={RIGHT} className="tree-right" />
    </div>
  );
}
