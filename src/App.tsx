import '@fortawesome/fontawesome-free/css/all.css';
import './App.scss';
import './index.css';

const tabs = [
  { id: 'tab-1', title: 'Tab 1', content: 'Some text 1' },
  { id: 'tab-2', title: 'Tab 2', content: 'Some text 2' },
  { id: 'tab-3', title: 'Tab 3', content: 'Some text 3' },
];

export const App = () => (
  <>
    <nav
      className="navbar bg-base-200 shadow fixed top-0 w-full z-50"
      data-cy="Nav"
    >
      <div className="max-w-7xl mx-auto w-full px-4">
        <div className="navbar-start space-x-2">
          <a href="/" className="btn btn-ghost normal-case font-semibold">
            Home
          </a>
          <a href="/tabs" className="btn btn-ghost normal-case">
            Tabs
          </a>
        </div>
      </div>
    </nav>

    {/* Main content (pushes down to clear fixed navbar height) */}
    <div className="pt-24 pb-10">
      <div className="max-w-7xl mx-auto px-4">
        <h1 data-cy="page-title" className="text-3xl font-bold mb-4">
          Home page
        </h1>
        <h1 data-cy="page-title" className="text-3xl font-bold mb-4">
          Tabs page
        </h1>
        <h1 data-cy="page-title" className="text-3xl font-bold mb-8">
          Page not found
        </h1>

        <div className="tabs tabs-lifted mb-6">
          <a data-cy="Tab" href="#/" className="tab tab-active">
            Tab 1
          </a>
          <a data-cy="Tab" href="#/" className="tab">
            Tab 2
          </a>
          <a data-cy="Tab" href="#/" className="tab">
            Tab 3
          </a>
        </div>

        <div className="text-base-content" data-cy="TabContent">
          Please select a tab
        </div>
      </div>
    </div>
  </>
);
