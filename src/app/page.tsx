import MainLayoutWrapper from "../components/MainLayoutWrapper";
import { logoPaths } from "../components/logoData";
import ErrorBoundary from "../components/ErrorBoundary";

export default function Home() {
  return (
    <ErrorBoundary>
      <MainLayoutWrapper logoPaths={logoPaths} />
    </ErrorBoundary>
  );
}

