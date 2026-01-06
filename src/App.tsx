import { DecisionProvider } from "@/context/DecisionContext";
import { DecisionTitle } from "@/components/DecisionTitle";
import { ScoreMatrix } from "@/components/ScoreMatrix";
import { ScoreCards } from "@/components/ScoreCards";
import { Results } from "@/components/Results";
import { useIsDesktop } from "@/hooks/useMediaQuery";

function DecisionApp() {
  const isDesktop = useIsDesktop();

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <DecisionTitle />

        <section className="mt-8">
          <h2 className="text-xl font-semibold mb-4">Your Scores</h2>
          {isDesktop ? <ScoreMatrix /> : <ScoreCards />}
        </section>

        <section className="mt-8">
          <Results />
        </section>
      </div>
    </div>
  );
}

function App() {
  return (
    <DecisionProvider>
      <DecisionApp />
    </DecisionProvider>
  );
}

export default App;
