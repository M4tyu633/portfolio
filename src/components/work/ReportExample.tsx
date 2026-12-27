"use client";

import { useState } from "react";

const pesos = new Intl.NumberFormat("en-PH", {
  style: "currency",
  currency: "PHP",
  maximumFractionDigits: 2,
  minimumFractionDigits: 0,
});

// A missing branch is deliberately represented by null. A filed zero is data.
export default function ReportExample() {
  const [amount, setAmount] = useState("0");
  const [filed, setFiled] = useState<number | null>(null);
  const pending = filed === null;
  const valid = /^\d{1,8}(?:\.\d{1,2})?$/.test(amount.trim());

  return (
    <figure className="report-example" aria-labelledby="report-title">
      <figcaption>
        <h3 id="report-title">Daily sales</h3>
        <span>Sample data</span>
      </figcaption>
      <table aria-label="Sales reports from two sample branches">
        <thead>
          <tr>
            <th scope="col">Branch</th>
            <th scope="col">Report</th>
            <th scope="col">Sales</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">A</th>
            <td>Received</td>
            <td>₱0</td>
          </tr>
          <tr>
            <th scope="row">B</th>
            <td>{pending ? "Missing" : "Received"}</td>
            <td>{pending ? "—" : pesos.format(filed)}</td>
          </tr>
        </tbody>
        <tfoot>
          <tr>
            <th scope="row" colSpan={2}>
              Total sales
            </th>
            <td>{pending ? "Pending" : pesos.format(filed)}</td>
          </tr>
        </tfoot>
      </table>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          if (!pending) setFiled(null);
          else if (valid) setFiled(Number(amount));
        }}
      >
        <label htmlFor="sample-sales">Branch B sales</label>
        <div className="sales-entry">
          <span>
            <span aria-hidden="true">₱</span>
            <input
              id="sample-sales"
              type="text"
              inputMode="decimal"
              aria-label="Branch B sales in pesos"
              aria-describedby="sales-hint"
              aria-invalid={pending && !valid}
              value={amount}
              maxLength={11}
              readOnly={!pending}
              onFocus={(event) => {
                if (pending) event.target.select();
              }}
              onChange={(event) => setAmount(event.target.value)}
            />
          </span>
          <button type="submit" disabled={pending && !valid}>
            {pending ? "File report" : "Remove report"}
          </button>
        </div>
        <div id="sales-hint" role="status">
          {pending
            ? !valid
              ? "Enter an amount from ₱0 to ₱99,999,999.99."
              : "The total waits for both branches. File ₱0 to confirm a day with no sales."
            : filed === 0
              ? "Both branches reported zero sales. The total is confirmed."
              : "Both branches have reported. The total now includes Branch B."}
        </div>
      </form>
    </figure>
  );
}
