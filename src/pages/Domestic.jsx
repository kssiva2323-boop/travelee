import PackageCard from "../components/PackageCard";
import { packages } from "../data/packages";

function Domestic() {
  const domestic = packages.filter(
    (item) => item.category === "domestic"
  );

  return (
    <div className="card-grid">
      {domestic.map((item) => (
        <PackageCard
          key={item.id}
          packageItem={item}
        />
      ))}
    </div>
  );
}

export default Domestic;