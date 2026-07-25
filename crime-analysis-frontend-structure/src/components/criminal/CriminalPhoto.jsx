import { getInitials } from "../../utils/helpers";

function CriminalPhoto({ name }) {
  const initials = getInitials(name);

  return (
    <div className="w-28 h-28 rounded-2xl flex items-center justify-center mx-auto police-badge-lg">
      <span className="text-[#0C1425] text-3xl font-bold">{initials}</span>
    </div>
  );
}

export default CriminalPhoto;
