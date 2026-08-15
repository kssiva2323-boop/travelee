import PackageCard from "../components/PackageCard";
import { packages } from "../data/packages";

function International() {
  const international = packages.filter(
    (item) => item.category === "international"
  );

  return (
    <div className="card-grid">
      {international.map((item) => (
        <PackageCard
          key={item.id}
          packageItem={item}
        />
      ))}
    </div>
  );
}

export default International;