import React from 'react';
import Quiz from './components/Quiz';
import Landing from './components/Landing';
import Results from './components/Results';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';

const App = () => {
    return (
        <Router>
            <Switch>
                <Route path="/" exact component={Landing} />
                <Route path="/quiz" component={Quiz} />
                <Route path="/results" component={Results} />
            </Switch>
        </Router>
    );
};

export default App;