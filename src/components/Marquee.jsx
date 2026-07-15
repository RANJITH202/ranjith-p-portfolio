const items = [
  'Flutter',
  'Dart',
  'Clean Architecture',
  'Bloc · Cubit · Riverpod',
  'Firebase',
  'REST · WebSocket',
  'TDD · CI/CD',
]
const seps = ['#4EA8FF', '#8B7CF6']

function Row() {
  return (
    <>
      {items.map((it, i) => (
        <span key={i} style={{ display: 'contents' }}>
          <span>{it}</span>
          <span style={{ color: seps[i % 2] }}>◆</span>
        </span>
      ))}
    </>
  )
}

export default function Marquee() {
  return (
    <div
      style={{
        position: 'relative',
        overflow: 'hidden',
        borderTop: '1px solid rgba(255,255,255,.05)',
        borderBottom: '1px solid rgba(255,255,255,.05)',
        padding: '18px 0',
        background: '#070810',
      }}
    >
      <div
        style={{
          display: 'flex',
          gap: '56px',
          width: 'max-content',
          animation: 'marquee 26s linear infinite',
          fontFamily: "'Space Grotesk',sans-serif",
          fontSize: '14px',
          letterSpacing: '.14em',
          textTransform: 'uppercase',
          color: '#5b5f6b',
          whiteSpace: 'nowrap',
        }}
      >
        <Row />
        <Row />
      </div>
    </div>
  )
}
