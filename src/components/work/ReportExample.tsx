"use client";

import { useState } from "react";

/** Portfolio illustration. The two reports are fictional and live only in this component. */
export default function ReportExample() {
  const [received, setReceived] = useState(false);

  return (
    <figure
      className="report-example"
      data-filed={received}
      aria-labelledby="report-title"
    >
      <figcaption>
        <span>
          Sample report <b aria-hidden="true">{received ? "2 / 2" : "1 / 2"}</b>
        </span>
        <h3 id="report-title">Zero sales or a missing report?</h3>
      </figcaption>
      <table>
        <caption className="sr-only">
          Two fictional branches on the same day
        </caption>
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
          <tr data-missing={!received}>
            <th scope="row">B</th>
            <td>{received ? "Received" : "Missing"}</td>
            <td>{received ? "₱0" : "Unknown"}</td>
          </tr>
        </tbody>
      </table>
      <label>
        <input
          type="checkbox"
          checked={received}
          onChange={(event) => setReceived(event.currentTarget.checked)}
        />
        Add Branch B’s zero-sales report
      </label>
      <p role="status">
        {received
          ? "Both reports confirm zero sales. The dashboard can now include both branches."
          : "Branch A reported zero sales. Branch B’s total is unknown until its report arrives."}
      </p>
    </figure>
  );
}
