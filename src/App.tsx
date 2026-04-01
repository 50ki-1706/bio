import { FaXTwitter, FaInstagram } from 'react-icons/fa6'

interface LinkItem {
  name: string
  url: string
  icon: React.ReactNode
}

const links: LinkItem[] = [
  {
    name: 'X',
    url: 'https://x.com/ini_50ki',
    icon: <FaXTwitter className="text-4xl" />,
  },
  {
    name: 'X (Tech)',
    url: 'https://x.com/50ki_0nigiri',
    icon: <FaXTwitter className="text-4xl" />,
  },
  {
    name: 'Instagram',
    url: 'https://www.instagram.com/okada_97/',
    icon: <FaInstagram className="text-4xl" />,
  },
  {
    name: 'Qiita',
    url: 'https://qiita.com/50ki_0nigiri',
    icon: null,
  },
  {
    name: 'Zenn',
    url: 'https://zenn.dev/tiyo5151',
    icon: null,
  },
]

function App() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-base-100">
      <div className="max-w-md w-full">
        <h1 className="text-3xl font-bold text-center mb-8 text-base-content">
          Links
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-xl"
            >
              <div className="card card-compact bg-base-200 hover:bg-base-300 transition-colors cursor-pointer">
                <div className="card-body items-center text-center py-6">
                  {link.icon ? (
                    <span aria-hidden="true">{link.icon}</span>
                  ) : (
                    <span className="text-2xl font-bold">{link.name}</span>
                  )}
                  {link.icon && (
                    <span className="card-title text-sm">{link.name}</span>
                  )}
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}

export default App
