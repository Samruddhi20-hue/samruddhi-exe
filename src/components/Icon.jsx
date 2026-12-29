const d = {
  card: 'M3 6h18v12H3zM3 10h18M7 15h4',
  pin: 'M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11zM12 8v4M10 10h4', map: 'M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14',
  camera: 'M3 8h4l2-3h6l2 3h4v11H3zM9 13a3 3 0 1 0 6 0a3 3 0 1 0-6 0', chip: 'M7 7h10v10H7zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4',
  chart: 'M4 20V4M4 20h16M8 16v-4M12 16V8M16 16v-6', leaf: 'M5 19C5 9 11 5 20 5c0 10-5 14-15 14zM5 19l8-8', mic: 'M9 6a3 3 0 0 1 6 0v5a3 3 0 0 1-6 0zM5 11a7 7 0 0 0 14 0M12 18v3',
  text: 'M4 6h16M4 12h16M4 18h10', target: 'M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0M9 12a3 3 0 1 0 6 0a3 3 0 1 0-6 0', play: 'M7 4l12 8-12 8z', chat: 'M4 5h16v11H10l-5 4v-4H4z',
  person: 'M8 8a4 4 0 1 0 8 0a4 4 0 1 0-8 0M4 21c0-10 16-10 16 0', screen: 'M3 4h18v12H3zM9 20h6M12 16v4',
  linkedin: 'M4 4h16v16H4zM8 10v7M8 7v.5M12 17v-7M12 12c1-3 5-3 5 1v4', github: 'M9 19c-5 1-5-3-6-3M15 21v-4c0-1 0-2-1-2 3 0 6-1 6-6 0-1-.5-3-1.500-3.500 0-1 .2-2-.3-3-1 0-3 1-3.500 1.500-2-.5-3-.5-5 0C9 3.500 7 2.500 6 2.500c-.5 1-.3 2-.3 3C4.500 6 4 8 4 9c0 5 3 6 6 6-1 0-1 1-1 2v4',
  mail: 'M3 5h18v14H3zM3 6l9 7 9-7', phone: 'M5 3h4l2 5-3 2c1 3 3 5 6 6l2-3 5 2v4c0 1-1 2-2 2C10 21 3 14 3 5c0-1 1-2 2-2z',
}
export default function Icon({ n }) {
  return <svg className="icon" viewBox="0 0 24 24" aria-hidden="true"><path d={d[n]} /></svg>
}
