import type React from 'react';

export const styles: Record<string, React.CSSProperties> = {
  app: {
    fontFamily: "Inter, Roboto, system-ui, -apple-system, 'Segoe UI', 'Helvetica Neue', Arial",
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '24px'
  },
  title: { margin: 0, marginBottom: 18, fontSize: 28 },
  container: {
    display: 'flex',
    gap: 24,
    alignItems: 'flex-start',
    flexWrap: 'wrap'
  },
  board: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 72px)',
    gridTemplateRows: 'repeat(3, 72px)',
    gap: 6,
    background: '#eff1f7ff',
    padding: 6,
    borderRadius: 8
  },
  panel: {
    minWidth: 220,
    maxWidth: 320,
    background: '#0c0101ff',
    padding: 12,
    borderRadius: 8,
    boxShadow: '0 6px 20px rgba(2,6,23,0.08)'
  },
  status: { fontWeight: 600, marginBottom: 10 },
  button: {
    padding: '8px 12px',
    borderRadius: 6,
    border: 'none',
    cursor: 'pointer',
    background: '#111827',
    color: '#e02424ff'
  },
  info: { fontSize: 13, marginBottom: 8 },
  historyTitle: { fontSize: 13, marginBottom: 8, opacity: 0.9 },
  historyList: { paddingLeft: 18, margin: 0 },
  historyItem: { marginBottom: 6, fontSize: 13 },
  footer: { marginTop: 18, fontSize: 12, color: '#6b7280' }
  ,
  /* dialog / modal styles */
  dialogOverlay: {
    position: 'fixed',
    inset: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'rgba(2,6,23,0.45)',
    zIndex: 1000
  },
  dialogBox: {
    background: '#ffffff',
    padding: 24,
    borderRadius: 12,
    minWidth: 300,
    maxWidth: '90%',
    boxShadow: '0 10px 30px rgba(2,6,23,0.2)',
    textAlign: 'center'
  },
  winnerText: { fontSize: 20, fontWeight: 700, marginBottom: 14, color: '#0f172a' },
  dialogActions: { display: 'flex', justifyContent: 'center' },
  replayButton: {
    padding: '10px 16px',
    borderRadius: 8,
    border: 'none',
    cursor: 'pointer',
    background: '#2563eb',
    color: '#ffffff',
    fontWeight: 600
  }
};
