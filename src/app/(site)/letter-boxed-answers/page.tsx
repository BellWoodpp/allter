import type { Metadata } from "next";
import SolverClient from "./SolverClient";

export const metadata: Metadata = {
  title: "Letter Boxed Answers Solver",
  description:
    "Input Letter Boxed puzzle letters and generate legal solutions that respect adjacency rules while covering every required letter.",
};

export default function SolverPage() {
  return <SolverClient />;
}
