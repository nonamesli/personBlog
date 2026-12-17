import React, { Suspense } from 'react';
import ReactDOM from 'react-dom';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import ErrorBoundary from 'components/ErrorBoundary';
import { AuthProvider } from 'context/AuthContext';
import { AiAssistantProvider } from 'context/AiAssistantContext';
import AppLayout from 'components/Layout';
import RequireAuth from 'components/Common/RequireAuth';
import RequireAdmin from 'components/Common/RequireAdmin';
import { PageSkeleton } from 'components/Common/Skeletons';
import routes from './router/routes';
import './index.scss';

function renderRoute (route) {
  const { path, exact, component: Component, render, auth, admin } = route;
  return (
    <Route
      key={path || 'not-found'}
      path={path}
      exact={exact}
      render={props => {
        if (render) return render(props);
        let element = <Component {...props} />;
        if (admin) element = <RequireAdmin>{element}</RequireAdmin>;
        else if (auth) element = <RequireAuth>{element}</RequireAuth>;
        return element;
      }}
    />
  );
}

const App = () => (
  <Router>
    <AuthProvider>
      <AiAssistantProvider>
        <AppLayout>
          <ErrorBoundary>
            <Suspense fallback={<PageSkeleton />}>
              <Switch>
                {routes.map(renderRoute)}
              </Switch>
            </Suspense>
          </ErrorBoundary>
        </AppLayout>
      </AiAssistantProvider>
    </AuthProvider>
  </Router>
);

ReactDOM.render(<App />, document.getElementById('root'));
