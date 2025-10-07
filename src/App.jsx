import React from "react";
import "./App.css";
import Navbar from "./Navbar";
import Hero from "./Hero";
import Card from "./Card";
import Footer from "./Footer";


// example images for each card
import trainingImg from "./assets/card1.jpg";
import nutritionImg from "./assets/card3_1.avif";
import classesImg from "./assets/group.jpg";
import accessImg from "./assets/clock.jpg";
import getImg from "./assets/member.avif";

function App() {
  return (
    <div className="bg-[#1E1E1E] min-h-screen text-white">
      <Navbar />
      <Hero />

      <div className="flex flex-wrap justify-center gap-8 p-10">
        <Card
          heading="Your own Personal Trainer "
          desc="One-on-one expert coaching to reach your goals faster."
          imgSrc={trainingImg}
          bgColor="gray"
          btnText="Join Now"
        />
        <Card
          heading="Nutrition Guidance"
          desc="Custom meal plans to fuel your workouts and results."
          imgSrc={nutritionImg}
          bgColor="#C46C58"
          btnText="Learn More"
        />
        <Card
          heading="Enjoy Group Classes"
          desc="Fun and energetic sessions: yoga, HIIT, Zumba & more."
          imgSrc={classesImg}
          bgColor="#556270"
          btnText="Sign Up"
        />
        <Card
          heading="Now 24/7 Accessibility"
          desc="Train anytime with round-the-clock gym access."
          imgSrc={accessImg}
          bgColor="#C7965F"
          btnText="Get Started"
        />
         <Card
          heading="Member Perks"
          desc="Enjoy exclusive discounts, free workshops, and access to special fitness events."
          imgSrc={getImg}
          bgColor="#708090"
          btnText="Become a member"
        />
      </div>
      <Footer />
    </div>
  );
}

export default App;
