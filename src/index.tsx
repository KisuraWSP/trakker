/* @refresh reload */
import { render } from 'solid-js/web'
import { Router, Route } from "@solidjs/router"
import './index.css'
import { lazy } from 'solid-js'

const App = lazy(() => import('./pages/App.tsx'))
const Home = lazy(() => import('./pages/Home.tsx'))
const CreateTodo = lazy(() => import('./pages/CreateTodo.tsx'))
const UpdateTodo = lazy(() => import('./pages/updateTodo.tsx'))

const root = document.getElementById('root')

render(() => 
    <Router>
        <Route path="/" component={App} />
        <Route path="/home" component={Home} />
        <Route path="/create-todo" component={CreateTodo} />
        <Route path="/update-todo" component={UpdateTodo} />
    </Router>
    , 
    root!)
