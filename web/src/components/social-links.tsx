const socialLinks = [
  {
    label: "alfredautomationhub.me@proton.me",
    href: "mailto:alfredautomationhub.me@proton.me",
  },
];

export function SocialLinks() {
  return (
    <nav
      aria-label="Alfred Automations Hub contact"
      className="flex flex-wrap gap-x-5 gap-y-1"
    >
      {socialLinks.map((link) => (
        <a
          key={link.href}
          href={link.href}
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center font-medium underline decoration-neutral-300 underline-offset-4 transition-colors hover:text-neutral-900 hover:decoration-neutral-900 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-900"
        >
          {link.label}
        </a>
      ))}
    </nav>
  );
}
