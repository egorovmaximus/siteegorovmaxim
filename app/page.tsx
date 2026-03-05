import { siteConfig } from '../lib/siteconfig';

export default function HomePage() {
  const { name, nicknameLine, roles, about, location, links } = siteConfig;

  return (
    <main className="min-h-screen bg-white">
      <div className="pt-16 sm:pt-20 pl-6 pr-6 sm:pl-16">
        <div className="max-w-[640px]">
          <h1 className="text-[36px] sm:text-[40px] font-semibold tracking-tight text-neutral-900">
            {name}
          </h1>

          <div className="mt-3 text-neutral-500">—</div>

          <p className="mt-2 text-neutral-700">{nicknameLine}</p>

          <div className="mt-6 space-y-1.5">
            {roles.map((role) => (
              <div
                key={`${role.org}-${role.title}`}
                className="text-neutral-800"
              >
                <a
                  href={role.href}
                  className="underline underline-offset-2 hover:opacity-70 transition-opacity"
                  target="_blank"
                  rel="noreferrer"
                >
                  {role.org}
                </a>
                {role.badge ? (
                  <span className="text-neutral-600"> ({role.badge})</span>
                ) : null}
                <span className="text-neutral-700"> — {role.title}</span>
              </div>
            ))}
          </div>

          <div className="mt-6 space-y-1.5 text-neutral-700">
            <p>
              {about.label} · {about.value}
            </p>
            <p>
              {location.label} · {location.value}
            </p>
          </div>

          <div className="mt-6 text-neutral-700">
            {links.map((link, index) => (
              <span key={link.href}>
                <a
                  href={link.href}
                  className="underline underline-offset-2 hover:opacity-70 transition-opacity"
                  target="_blank"
                  rel="noreferrer"
                >
                  {link.label}
                </a>
                {index < links.length - 1 && <span> • </span>}
              </span>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
