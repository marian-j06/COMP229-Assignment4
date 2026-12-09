// A4 Unit Test 1 - About page (same structure as the Counter test in the Unit Testing slides)
import { render, screen } from "@testing-library/react";
import About from "../about";

//test block
test("renders the About page with my name and resume link", function () {
  // render the component on virtual dom
  render(<About />);

  //select the elements you want to check
  const heading = screen.getByText("About Me");
  const name = screen.getByText("Jason Mariano");
  const resumeLink = screen.getByText("View My Resume (PDF)");

  //assert the expected result
  expect(heading).toBeInTheDocument();
  expect(name).toHaveTextContent("Jason Mariano");
  expect(resumeLink).toHaveAttribute("href", "/Jason Mariano Resume.pdf");
});