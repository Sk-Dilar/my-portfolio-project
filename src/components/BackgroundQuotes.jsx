import { useState, useEffect } from 'react';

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
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <div
      className="fixed inset-0 pointer-events-none select-none z-0 overflow-hidden"
      aria-hidden="true"
    >
      {quotes.map((q, i) => {
        const pos = positions[i];
        if (!pos) return null;

        // On mobile, hide every other quote to reduce clutter
        if (isMobile && i % 2 !== 0) return null;

        // On mobile, push quotes more to the edges to avoid text overlap
        let horizontalPos = pos.left;
        if (isMobile) {
          horizontalPos = pos.left < 50 ? 2 : 75; // Stay very left or very right
        }

        return (
          <div
            key={i}
            className="transition-all duration-1000"
            style={{
              position: 'absolute',
              top: `${pos.top}%`,
              left: `${horizontalPos}%`,
              transform: `rotate(${pos.rotate}deg)`,
              maxWidth: isMobile ? '120px' : '280px', // Narrower on mobile
            }}
          >
            <p
              style={{
                fontFamily: "'Caveat', cursive",
                fontSize: isMobile ? '12px' : '16px', // Smaller on mobile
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
                fontSize: isMobile ? '8px' : '10px',
                fontWeight: 600,
                color: 'rgba(0,0,0,0.3)',
                margin: '3px 0 0 0',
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
