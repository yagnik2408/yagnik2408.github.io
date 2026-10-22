import { PERSON } from "@/constants/site";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-line px-5 py-10 text-sm text-ash md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 md:flex-row">
        <p>© {new Date().getFullYear()} {PERSON.name}. {PERSON.location}.</p>
        <ul className="flex gap-6">
          <li><a className="hover:text-ivory" href={PERSON.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
          <li><a className="hover:text-ivory" href={PERSON.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
          <li><a className="hover:text-ivory" href={`mailto:${PERSON.email}`}>Email</a></li>
        </ul>
      </div>
    </footer>
  );
}
