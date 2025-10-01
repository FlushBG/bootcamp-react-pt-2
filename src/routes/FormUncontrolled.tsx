import { useNavigate } from "react-router";
import "../styles/Form.scss";

const prices = {
  apples: 1.5,
  oranges: 2.99,
} as const;

const randomId = () => crypto.randomUUID().toUpperCase().split("-")[0];

const toInt = (value: unknown): number | null => {
  const n = parseInt(value as string);
  return isNaN(n) ? null : n;
};

export const FormUncontrolled = () => {
  const navigate = useNavigate();

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const apples = fd.get("apples");
    const oranges = fd.get("oranges");

    if (!apples || !oranges) return;

    const parsedApples = toInt(apples) ?? 0;
    const parsedOranges = toInt(oranges) ?? 0;
    const total = parsedApples * prices.apples + parsedOranges * prices.oranges;

    const queryString = `apples=${parsedApples}&oranges=${parsedOranges}&total=${total}`;
    navigate(`/order/${randomId()}?${queryString}`);
  };

  return (
    <form className="card" onSubmit={onSubmit}>
      <label htmlFor="id">
        Apples (${prices.apples.toFixed(2)})
        <input id="id" name="apples" type="number" defaultValue={0} min={0} />
      </label>
      <label>
        Oranges (${prices.oranges.toFixed(2)})
        <input name="oranges" type="number" defaultValue={0} min={0} />
      </label>
      <label>
        <input name="terms" type="checkbox" defaultChecked={false} />I agree to
        the terms and conditions
      </label>
      <button type="submit">Checkout</button>
    </form>
  );
};
