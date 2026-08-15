import PackageCard from "../components/PackageCard";
import { packages } from "../data/packages";

function Adventure() {
  const adventure = packages.filter(
    (item) => item.category === "adventure"
  );

  return (
    <div className="card-grid">
      {adventure.map((item) => (
        <PackageCard
          key={item.id}
          packageItem={item}
        />
      ))}
    </div>
  );
}

export default Adventure;