import { useEffect, useState } from "react";
import "./house.css";

const HOUSES = ["gryffindor", "slytherin", "ravenclaw", "hufflepuff"] as const;
type House = (typeof HOUSES)[number];
const STORAGE_KEY = "owl-post-house";

function loadHouse(): House {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return HOUSES.find((h) => h === stored) ?? "gryffindor";
  } catch {
    return "gryffindor";
  }
}

export function HousePicker(): React.JSX.Element {
  const [house, setHouse] = useState(loadHouse);

  useEffect(() => {
    document.documentElement.dataset.house = house;
    try {
      localStorage.setItem(STORAGE_KEY, house);
    } catch {
      // Storage unavailable: the choice lasts for this session.
    }
  }, [house]);

  return (
    <fieldset className="house-picker">
      <legend className="mono-label">Your house</legend>
      {HOUSES.map((h) => (
        <label key={h}>
          <input
            type="radio"
            name="house"
            className="sr-only"
            checked={h === house}
            onChange={() => setHouse(h)}
          />
          {h}
        </label>
      ))}
    </fieldset>
  );
}
