"use client";

import { useLayoutEffect, useRef, useState } from "react";

const characters = [
  {
    name: "Fox gentleman",
    powers: ["Death speech"],
    level: 589,
    age: 89,
    chanceOfDeath: 58,
    weapons: "Boring speech",
    habitats: "Mansion",
    rank: 6,
  },
  {
    name: "Robot",
    powers: ["Transform", "rock punch", "curse"],
    level: 1000,
    age: 25,
    chanceOfDeath: 95,
    weapons: "Transform",
    habitats: "everywhere",
    rank: 3,
  },
  {
    name: " whiteFox",
    powers: ["Sleep", "Death scream", "fly"],
    level: 765,
    age: 6,
    chanceOfDeath: 26,
    weapons: "Death scream",
    habitats: "Forest",
    rank: 4,
  },
  {
    name: "Sunglasses",
    powers: ["Blind", "future stare"],
    level: 600,
    age: 1205,
    chanceOfDeath: 12,
    weapons: "Blind",
    habitats: "The bad woods",
    rank: 6,
  },
  {
    name: "The dragon gem",
    powers: ["(can destroy a level 1000)"],
    level: null,
    age: null,
    chanceOfDeath: null,
    weapons: "Destruction",
    habitats: "null",
    rank: null,
  },
  {
    name: "Scarf",
    powers: ["Srangle", "whip", "imitate", "Burn"],
    level: 545,
    age: 6589,
    chanceOfDeath: 56,
    weapons: "srangle",
    habitats: "Scarf stall",
    rank: 5,
  },
  {
    name: "Prowler",
    powers: null,
    level: null,
    age: null,
    chanceOfDeath: 99.99,
    weapons: null,
    habitats: null,
    rank: 6,
  },
  {
    name: "Demon hero",
    powers: ["Black magic"],
    level: 999,
    age: 500,
    chanceOfDeath: 58,
    weapons: "Chaos wepons",
    habitats: "everywhere",
    rank: 3,
  },
  {
    name: "Elephant hero",
    powers: ["Animal magic"],
    level: 990,
    age: 250,
    chanceOfDeath: 69,
    weapons: "Brute force",
    habitats: "Everywhere",
    rank: 5,
  },
  {
    name: "Power hero",
    powers: ["Obsorb", "everything"],
    level: 1000,
    age: 30,
    chanceOfDeath: 99,
    weapons: "Powerfull swords",
    habitats: null,
    rank: 5,
  },
  {
    name: "elemental hero",
    powers: ["Elemental magic"],
    level: 1000,
    age: 100,
    chanceOfDeath: 78,
    weapons: "elements",
    habitats: "everywhere",
    rank: 2,
  },
  {
    name: "Forest hero",
    powers: ["Nature magic"],
    level: 950,
    age: 3000,
    chanceOfDeath: 45,
    weapons: "nature magic",
    habitats: "Forest",
    rank: 1,
  },
];

function getDeathRisk(chanceOfDeath) {
  if (chanceOfDeath == null || Number.isNaN(Number(chanceOfDeath))) {
    return { label: "Unknown", className: "riskUnknown" };
  }

  const value = Number(chanceOfDeath);

  if (value <= 30) {
    return { label: "Low", className: "riskLow" };
  }

  if (value <= 70) {
    return { label: "Medium", className: "riskMedium" };
  }

  if (value <= 90) {
    return { label: "High", className: "riskHigh" };
  }

  return { label: "Extreme", className: "riskExtreme" };
}

function prettyValue(value) {
  if (value == null || value === "null") {
    return "Unknown";
  }

  if (Array.isArray(value)) {
    return value.length ? value.join(", ") : "Unknown";
  }

  return value;
}

export default function Home() {
  const [currentHeroIndex, setCurrentHeroIndex] = useState(0);
  const heroCardRefs = useRef([]);
  const currentHero = characters[currentHeroIndex];

  const deathPercent = Number(currentHero.chanceOfDeath);
  const hasDeathPercent = Number.isFinite(deathPercent);
  const safeDeathPercent = hasDeathPercent
    ? Math.min(Math.max(deathPercent, 0), 100)
    : 0;
  const deathRisk = getDeathRisk(currentHero.chanceOfDeath);

  const moveHero = (step) => {
    setCurrentHeroIndex((oldIndex) => {
      const totalHeroes = characters.length;
      return (oldIndex + step + totalHeroes) % totalHeroes;
    });
  };

  const pickHero = (index) => {
    setCurrentHeroIndex(index);
  };

  useLayoutEffect(() => {
    const selectedCard = heroCardRefs.current[currentHeroIndex];

    if (!selectedCard) {
      return;
    }

    selectedCard.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "center",
    });
  }, [currentHeroIndex]);

  return (
    <main className="page">
      <h1 className="title">HeroForge Character Picker</h1>
      <p className="subtitle">Pick a hero for your next adventure.</p>
      <button type="button" className="comingSoonButton">
        game coming in April
      </button>

      <section className="carousel" aria-label="Character carousel">
        <button
          className="arrowButton"
          onClick={() => moveHero(-1)}
          aria-label="Previous character"
        >
          ◀
        </button>

        <div className="characterRow">
          {characters.map((character, index) => (
            <button
              key={character.name}
              ref={(node) => {
                heroCardRefs.current[index] = node;
              }}
              onClick={() => pickHero(index)}
              className={`characterCard ${
                currentHeroIndex === index ? "selected" : ""
              }`}
              aria-current={currentHeroIndex === index}
            >
              <span className="characterName">{character.name}</span>
              <span className="characterLevel">Level {character.level}</span>
            </button>
          ))}
        </div>

        <button
          className="arrowButton"
          onClick={() => moveHero(1)}
          aria-label="Next character"
        >
          ▶
        </button>
      </section>

      <section className="statsBox" aria-live="polite">
        <h2>{currentHero.name}</h2>
        <ul>
          <li>
            <strong>Name:</strong> {prettyValue(currentHero.name)}
          </li>
          <li>
            <strong>Powers:</strong> {prettyValue(currentHero.powers)}
          </li>
          <li>
            <strong>Level:</strong> {prettyValue(currentHero.level)}
          </li>
          <li>
            <strong>Age:</strong> {prettyValue(currentHero.age)}
          </li>
          <li>
            <strong>Habitats:</strong> {prettyValue(currentHero.habitats)}
          </li>
          <li>
            <strong>Weapons:</strong> {prettyValue(currentHero.weapons)}
          </li>
          <li>
            <strong>Chance of death:</strong>{" "}
            {hasDeathPercent ? `${deathPercent}%` : "N/A"}{" "}
            <span className={`riskPill ${deathRisk.className}`}>
              {deathRisk.label}
            </span>
            {hasDeathPercent ? (
              <div
                className="deathRiskGraph"
                role="img"
                aria-label={`Death chance slider at ${safeDeathPercent} percent, risk level ${deathRisk.label}`}
              >
                <div className="riskTrack">
                  <span
                    className="riskThumb"
                    style={{ left: `${safeDeathPercent}%` }}
                    aria-hidden="true"
                  />
                </div>
                <div className="riskPips" aria-hidden="true">
                  <span style={{ left: "0%" }} />
                  <span style={{ left: "30%" }} />
                  <span style={{ left: "70%" }} />
                  <span style={{ left: "90%" }} />
                  <span style={{ left: "100%" }} />
                </div>
                <div className="riskLabels" aria-hidden="true">
                  <span style={{ left: "15%" }}>Low</span>
                  <span style={{ left: "50%" }}>Medium</span>
                  <span style={{ left: "80%" }}>High</span>
                  <span style={{ left: "95%" }}>Extreme</span>
                </div>
              </div>
            ) : null}
          </li>
        </ul>
      </section>
    </main>
  );
}
