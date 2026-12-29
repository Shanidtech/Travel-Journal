import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import AppRoutes from './routes/AppRoutes';

function App() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-[var(--accent-gold)] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#0d1713] focus:shadow-lg"
      >
        Skip to main content
      </a>
      <Navbar />
      <div id="main-content" tabIndex={-1} className="flex-1 outline-none">
        <AppRoutes />
      </div>
      <Footer />
    </div>
  );
}

export default App;
