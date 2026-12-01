import './globals.css'

export const metadata = {
  title: 'Quiz Competition Software',
  description: 'Developed by Rajan Bhandari',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="description" content="Developed By PU Note Team | Rajan Bhandari | Sandesh Acharya" />
        <meta property="og:title" content="Quiz Competition Software By PU Note Team" />
        <meta property="og:description" content="Developed By PU Note Team | Rajan Bhandari | Sandesh Acharya" />
        <meta property="og:image" content="https://quiz.punote.com/og-image.png" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="Quiz Competition Software By PU Note Team" />
        <meta name="twitter:image" content="https://quiz.punote.com/og-image.png" />
      </head>
      <body>{children}</body>
    </html>
  )
}
