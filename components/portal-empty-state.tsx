import { SiteIcon, type SiteIconName } from "@/components/site-icon";

export function PortalEmptyState({
  icon,
  title,
  children,
}: {
  icon: SiteIconName;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="portal-empty-state">
      <span className="portal-empty-icon"><SiteIcon name={icon} /></span>
      <h3>{title}</h3>
      <p>{children}</p>
    </div>
  );
}
