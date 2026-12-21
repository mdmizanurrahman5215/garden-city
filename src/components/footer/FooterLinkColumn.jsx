import { Link } from "react-router-dom";

function FooterLinkColumn({ column }) {
  if (!column) return null;
  const links = Array.isArray(column?.links) ? column.links : [];

  return (
    <div>
      <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
        {column?.title ?? "Links"}
      </h3>

      <ul className="mt-4 space-y-2.5">
        {links.map((item) => (
          <li key={item?.to ?? item?.label}>
            <Link
              to={item?.to ?? "/"}
              className="group inline-flex items-center text-sm text-muted transition-colors duration-200 hover:text-foreground"
            >
              <span className="mr-2 h-px w-0 bg-accent transition-all duration-300 group-hover:w-3" />
              <span>{item?.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default FooterLinkColumn;