type StatsCardProps = {
    title: string;
    value: string;
    subtitle: string;
  };
  
  export default function StatsCard({
    title,
    value,
    subtitle,
  }: StatsCardProps) {
    return (
      <div className="vxd-stat">
        <p className="vxd-stat-title">{title}</p>
  
        <p className="vxd-stat-value">{value}</p>
  
        <p className="vxd-stat-sub">{subtitle}</p>
      </div>
    );
  }