import { useMemo } from "react";
import "./glyphField.styles.scss";

const CHARS =
  "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモラリルレロワ0123456789ABCDEF";

const LAYOUTS = {
  left: [2, 6, 10, 14, 19],
  right: [81, 86, 90, 94, 98],
  split: [2, 6, 11, 89, 94, 98],
};

const randomGlyphs = (length) =>
  Array.from({ length }, () => CHARS[Math.floor(Math.random() * CHARS.length)]).join("");

const GlyphField = ({ side = "right" }) => {
  const columns = useMemo(
    () =>
      (LAYOUTS[side] || LAYOUTS.right).flatMap((left, i) =>
        [0, 1].map((pass) => ({
          id: `${i}-${pass}`,
          left,
          text: randomGlyphs(9 + Math.floor(Math.random() * 7)),
          duration: 10 + Math.random() * 9,
          delay: -(Math.random() * 18 + pass * 6),
        }))
      ),
    [side]
  );

  return (
    <div className="glyph-field" aria-hidden="true">
      {columns.map((column) => (
        <span
          key={column.id}
          style={{
            left: `${column.left}%`,
            animationDuration: `${column.duration}s`,
            animationDelay: `${column.delay}s`,
          }}
        >
          {column.text}
        </span>
      ))}
    </div>
  );
};

export default GlyphField;
