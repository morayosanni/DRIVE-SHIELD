import './globals.css'

export const metadata = {
  title: 'DriveShield | Vehicle Protection Membership',
  description: 'Affordable vehicle repair support, certified mechanics and smarter maintenance for Nigerian drivers.'
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
