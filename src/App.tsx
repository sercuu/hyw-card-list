import { lazy } from "react";

const ResultPage = lazy(() => import("./pages/result"));
import { ErrorBoundary } from "react-error-boundary";
import fallbackRender from "./component/fallbackRender";

function App() {
  return (
    <ErrorBoundary fallbackRender={fallbackRender}>
      <ResultPage />
    </ErrorBoundary>
  );
}

export default App;
