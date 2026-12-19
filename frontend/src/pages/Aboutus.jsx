import { Link } from 'react-router-dom'

const principles = [
  {
    title: 'Know what you’re buying',
    text: 'Check the price, description and available quantity together on each product page.',
    icon: 'M3 3h9l9 9-9 9-9-9Z M8 8h.01',
  },
  {
    title: 'Pick up where you left off',
    text: 'Add items to your cart while signed in and come back to review your choices later.',
    icon: 'M4 7h16l1 14H3L4 7Z M8 9V6a4 4 0 0 1 8 0v3',
  },
  {
    title: 'Ask before you decide',
    text: 'Have a question about a product? Send us its name and the details you’d like us to check.',
    icon: 'M5 18a8 8 0 0 1-2-6 9 9 0 1 1 9 9 10 10 0 0 1-4-1l-5 1Z M8 11h8 M8 15h5',
  },
]

function Storefront() {
  return (
    <svg viewBox="0 0 400 310" aria-hidden="true" className="mx-auto w-full max-w-sm">
      <circle cx="200" cy="154" r="145" fill="#dbeafe" />
      <circle cx="319" cy="55" r="24" fill="#fbbf24" />
      <ellipse cx="199" cy="275" rx="172" ry="11" fill="#bfdbfe" />
      <g stroke="#172554" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <path fill="#fff" d="M82 108h236v162H82z" />
        <rect x="98" y="152" width="114" height="86" rx="5" fill="#bfdbfe" />
        <path d="m110 196 30-30m-27 47 47-47" stroke="white" />
        <path d="M128 222v-29h54v29m-61 0h68" fill="#2563eb" />
        <rect x="231" y="152" width="68" height="118" rx="4" fill="#2563eb" />
        <path d="M242 164h46v62h-46z" fill="#dbeafe" />
        <path d="M242 238h8" stroke="white" />
        <rect x="94" y="42" width="212" height="49" rx="10" fill="#172554" />
        <text x="200" y="74" stroke="none" fill="white" fontSize="25" fontWeight="700" textAnchor="middle">ApniMarket</text>
        {Array.from({ length: 7 }, (_, i) => (
          <path
            key={i}
            fill={i % 2 ? '#fff' : '#2563eb'}
            d={`M${88 + 32 * i} 87h32L${100 + 40 * i} 119a20 20 0 0 1-40 0Z`}
          />
        ))}
        <path d="M43 271h314" />
        <path fill="#fbbf24" d="M47 222h64v49H47z" />
        <path fill="#fef3c7" d="M70 222h17v19H70z" />
        <path fill="#fff" d="M306 224h50l4 47h-58z" />
        <path d="M320 232v-15a11 11 0 0 1 22 0v15" fill="none" />
        <path d="M322 249q9 11 18 0" stroke="#2563eb" fill="none" />
      </g>
    </svg>
  )
}

export default function AboutUs({ shopPath = '/', contactPath = '/contact' }) {
  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10 text-slate-900 sm:py-16">
      <div className="mx-auto max-w-6xl">
        <header className="grid items-center gap-6 rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 lg:grid-cols-2 lg:p-14">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-blue-700">
              About ApniMarket
            </p>
            <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Your local market, <span className="text-blue-700">online.</span>
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-8 text-slate-600">
              From a laptop for your first job to a new phone for someone at home,
              ApniMarket brings everyday electronics and home appliances together in one place.
            </p>
            <Link to={shopPath} className="mt-7 inline-flex items-center gap-3 rounded-xl bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800 focus-visible:outline-offset-4">
              Explore the shop <span aria-hidden="true">→</span>
            </Link>
          </div>
          <Storefront />
        </header>

        <section className="my-12 grid gap-5 px-2 sm:px-6 lg:grid-cols-3" aria-labelledby="story">
          <h2 id="story" className="text-3xl font-bold tracking-tight">Why “Apni”?</h2>
          <p className="max-w-3xl text-lg leading-8 text-slate-700 lg:col-span-2">
            In Hindi, <span lang="hi">अपनी</span> (apni) means “our own.” We chose
            that name because we love the familiarity of a neighbourhood shop.
            You can look around at your own pace, ask a question and come back
            when you’re ready. That’s how we want shopping here to feel.
          </p>
        </section>

        <section aria-label="Shopping at ApniMarket" className="grid gap-4 md:grid-cols-3">
          {principles.map(({ title, text, icon }) => (
            <article key={title} className="rounded-2xl border border-slate-200 bg-white p-6">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" className="h-7 w-7 text-blue-700">
                <path d={icon} />
              </svg>
              <h2 className="mt-5 text-xl font-bold">{title}</h2>
              <p className="mt-2 leading-7 text-slate-600">{text}</p>
            </article>
          ))}
        </section>

        <section className="mt-8 flex flex-col items-start justify-between gap-5 rounded-2xl bg-slate-900 p-6 text-white sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="text-2xl font-bold">What would you like to see here?</h2>
            <p className="mt-2 text-slate-300">Tell us about a product you couldn’t find or share a suggestion.</p>
          </div>
          <Link to={contactPath} className="shrink-0 rounded-xl bg-white px-5 py-3 font-semibold text-blue-800 hover:bg-blue-50 focus-visible:outline-offset-4">
            Contact us <span aria-hidden="true">→</span>
          </Link>
        </section>
      </div>
    </main>
  )
}
