// Scattered handwritten coding quotes across the entire page background
const quotes = [
  { text: '"First, solve the problem. Then, write the code."', author: '— John Johnson' },
  { text: '"Make it work, make it right, make it fast."', author: '— Kent Beck' },
  { text: '"Clean code always looks like it was written by someone who cares."', author: '— Robert C. Martin' },
  { text: '"Any fool can write code a computer understands."', author: '— Martin Fowler' },
  { text: '"It\'s not a bug — it\'s an undocumented feature."', author: '— Anonymous' },
  { text: '"Simplicity is the soul of efficiency."', author: '— Austin Freeman' },
  { text: '"The best code is no code at all."', author: '— Jeff Atwood' },
  { text: '"Programs must be written for people to read."', author: '— Harold Abelson' },
  { text: '"Code is like humor. When you explain it, it\'s bad."', author: '— Cory House' },
  { text: '"Premature optimization is the root of all evil."', author: '— Donald Knuth' },
  { text: '"Debugging is twice as hard as writing the code."', author: '— Brian Kernighan' },
  { text: '"Every great developer got there by solving problems they were unqualified to solve."', author: '— Patrick McKenzie' },
];

// Fixed random-ish positions spread across page height (in %)
// Using deterministic pseudo-random values so they don't jump on re-render
const positions = [
  { top: 8,  left: 5,  rotate: -2  },
  { top: 14, left: 58, rotate: 1.5 },
  { top: 22, left: 72, rotate: -1  },
  { top: 30, left: 3,  rotate: 2   },
  { top: 38, left: 45, rotate: -2.5},
  { top: 47, left: 68, rotate: 1   },
  { top: 55, left: 12, rotate: -1.5},
  { top: 63, left: 52, rotate: 2.5 },
  { top: 72, left: 78, rotate: -1  },
  { top: 80, left: 6,  rotate: 1.5 },
  { top: 87, left: 38, rotate: -2  },
  { top: 90, left: 65, rotate: 1   },
];

const BackgroundQuotes = () => {
  return (
    <div
      className="fixed inset-0 pointer-events-none select-none z-0 overflow-hidden"
      aria-hidden="true"
    >
      {quotes.map((q, i) => {
        const pos = positions[i];
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              top: `${pos.top}%`,
              left: `${pos.left}%`,
              transform: `rotate(${pos.rotate}deg)`,
              maxWidth: '280px',
            }}
          >
            <p
              style={{
                fontFamily: "'Caveat', cursive",
                fontSize: '16px',
                fontWeight: 900,
                color: 'rgba(0,0,0,0.4)',
                textDecoration: 'underline',
                textDecorationColor: 'rgba(0,0,0,0.4)',
                textUnderlineOffset: '3px',
                lineHeight: 1.5,
                margin: 0,
              }}
            >
              {q.text}
            </p>
            <p
              style={{
                fontFamily: "'Caveat', cursive",
                fontSize: '10px',
                fontWeight: 600,
                color: 'rgba(0,0,0,0.3)',
                margin: '4px 0 0 0',
                textTransform: 'uppercase',
                letterSpacing: '1px'
              }}
            >
              {q.author}
            </p>
          </div>
        );
      })}
    </div>
  );
};

export default BackgroundQuotes;
