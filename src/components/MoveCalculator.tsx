"use client";

import { useState } from "react";

const euro = (n: number) => `${Math.round(n).toLocaleString("ro-RO")} €`;
const digits = (s: string) => Number(s.replace(/\D/g, "").slice(0, 9));

/** Cu cât rămâi după vânzare: prețul minus creditul, impozitul și comisionul. */
export default function MoveCalculator() {
  const [price, setPrice] = useState(200000);
  const [loan, setLoan] = useState(60000);
  const [tax, setTax] = useState(1);
  const taxSum = (price * tax) / 100;
  const fee = price * 0.03;
  const left = price - loan - taxSum - fee;

  return (
    <div className="vc-calc">
      <div>
        <h3>Ce vinzi</h3>
        <label>
          Prețul de vânzare, în euro
          <input inputMode="numeric" value={price.toLocaleString("ro-RO")} onChange={(e) => setPrice(digits(e.target.value))} />
        </label>
        <label>
          Cât mai ai de dat la bancă, în euro
          <input inputMode="numeric" value={loan.toLocaleString("ro-RO")} onChange={(e) => setLoan(digits(e.target.value))} />
        </label>
        <fieldset>
          <legend>De când ai casa?</legend>
          <label>
            <input type="radio" name="tax" checked={tax === 1} onChange={() => setTax(1)} /> De peste 3 ani
          </label>
          <label>
            <input type="radio" name="tax" checked={tax === 3} onChange={() => setTax(3)} /> De cel mult 3 ani
          </label>
        </fieldset>
      </div>
      <div aria-live="polite">
        <h3>{left < 0 ? "Îți lipsesc cam" : "Îți rămân cam"}</h3>
        <b>{euro(Math.abs(left))}</b>
        <dl>
          <div><dt>Creditul rambursat</dt><dd>{euro(loan)}</dd></div>
          <div><dt>Impozitul, {tax}%</dt><dd>{euro(taxSum)}</dd></div>
          <div><dt>Comisionul, 3%</dt><dd>{euro(fee)}</dd></div>
        </dl>
        <small>
          Calcul orientativ, fără actele plătite de tine. Notarul poate calcula impozitul la o valoare mai mare decât prețul.
        </small>
      </div>
    </div>
  );
}
