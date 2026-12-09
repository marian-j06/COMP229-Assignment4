// A4 Unit Test 2 - Education page with MOCKED data
// (same idea as the Todos + jest.mock("axios") example in the Unit Testing slides)
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Education from "../education";
import { list } from "../../qualification/api-qualification.js";

// Replace the real API call with a fake one, so the test does not need the backend or database
jest.mock("../../qualification/api-qualification.js");

const dummyQualifications = [
  { _id: "1", title: "Qualification 1", firstname: "Jason", lastname: "Mariano" },
  { _id: "2", title: "Qualification 2", firstname: "Jason", lastname: "Mariano" },
  { _id: "3", title: "Qualification 3", firstname: "Jason", lastname: "Mariano" },
];

test("qualifications list", async function () {
  // the fake API returns our dummy data
  list.mockResolvedValue(dummyQualifications);

  // Education uses <Link>, so it needs a router around it
  render(
    <MemoryRouter>
      <Education />
    </MemoryRouter>
  );

  // wait for the 3 dummy qualifications to appear
  const first = await screen.findByText("Qualification 1");
  expect(first).toBeInTheDocument();
  expect(screen.getByText("Qualification 2")).toBeInTheDocument();
  expect(screen.getByText("Qualification 3")).toBeInTheDocument();
});