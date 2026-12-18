import { Route, Routes } from 'react-router-dom';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { DocsLayout } from './components/layout/DocsLayout';
import { ScrollToTop } from './components/common/ScrollToTop';
import { HomePage } from './pages/HomePage';
import { OverviewPage } from './pages/OverviewPage';
import { ConnectionPage } from './pages/ConnectionPage';
import { DataTypesPage } from './pages/DataTypesPage';
import { ApiReferencePage } from './pages/ApiReferencePage';
import { ConnectorsPage } from './pages/ConnectorsPage';
import { QuickSummaryPage } from './pages/QuickSummaryPage';
import { PlaygroundPage } from './pages/PlaygroundPage';
import { CommunityPage } from './pages/CommunityPage';
import { NotFoundPage } from './pages/NotFoundPage';

export default function App() {
  return (
    <div className="flex min-h-screen w-100 overflow-x-hidden flex-col bg-obsidian-950 text-zinc-100">
      <ScrollToTop />
      <Navbar />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/docs" element={<DocsLayout />}>
            <Route index element={<OverviewPage />} />
            <Route path="connect" element={<ConnectionPage />} />
            <Route path="types" element={<DataTypesPage />} />
            <Route path="api" element={<ApiReferencePage />} />
            <Route path="connectors" element={<ConnectorsPage />} />
            <Route path="summary" element={<QuickSummaryPage />} />
          </Route>
          <Route path="/playground" element={<PlaygroundPage />} />
          <Route path="/community" element={<CommunityPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}
