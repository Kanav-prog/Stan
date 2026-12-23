import '@fontsource-variable/dm-sans/index.css'
import '@fontsource-variable/manrope/index.css'
import './globals.css'
export const metadata = {
  title: 'Sprig — Your creator store',
  description: 'Sell digital downloads from one link in your bio.',
  referrer: 'no-referrer',
}
export default function Root({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
