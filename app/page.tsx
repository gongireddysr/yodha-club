import { ChapterTwo } from "@/components/chapter-two";
import { CharacterSection } from "@/components/character-section";
import { Hero } from "@/components/hero";
import { JoinForm } from "@/components/join-form";
import { StickyJoinBar } from "@/components/sticky-join-bar";
import { characters } from "@/data/characters";

export default function HomePage() {
  return (
    <main>
      <Hero />
      {characters.map((character) => (
        <CharacterSection key={character.id} character={character} />
      ))}
      <ChapterTwo />
      <JoinForm />
      <StickyJoinBar />
    </main>
  );
}
