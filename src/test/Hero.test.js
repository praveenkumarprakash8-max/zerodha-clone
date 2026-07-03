import React from "react";
import { render, screen } from "@testing-library/react";
// 1. Fixed Import Path (Removed /extend-expect)
import "@testing-library/jest-dom";
import Hero from "../Landing_page/home/Hero";

describe("Hero component", () => {
  // 2. Fixed Typo (Changed 'Text' to lowercase 'test')
  test("render hero image", () => {
    render(<Hero />);
    const heroImage = screen.getByAltText("hero image");
    expect(heroImage).toBeInTheDocument();
    expect(heroImage).toHaveAttribute("src", "media/images/homeHero.png");
  });
});
