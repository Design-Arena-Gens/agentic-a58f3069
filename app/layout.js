export const metadata = {
  title: 'Futuristic Lab - Baby Man & Giant Cat',
  description: 'Interactive animation scene',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0, overflow: 'hidden' }}>{children}</body>
    </html>
  )
}
