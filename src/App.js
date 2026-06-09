import React, {Component} from 'react';
import {BrowserRouter as Router, Route, Routes} from "react-router-dom";
import Todos from './components/Todos';
import Header from './layout/header';
import Addtodo from './components/Addtodo';
import About from './pages/About';
// import { v4 as uuidv4 } from "uuid";
import axios from 'axios';
import './App.css';

class App extends Component{

  state = {
    todos: []
    //   {
    //     id: uuidv4(),
    //     title : 'PBA Commissioner Cup',
    //     completed: false
    //   },
    //   {
    //     id: uuidv4(),
    //     title : 'NBA Commissioner Cup',
    //     completed: false
    //   },
    //   {
    //     id: uuidv4(),
    //     title : 'REACT Commissioner Cup',
    //     completed: false
    //   },
    // ]

  }

  componentDidMount() {
    axios.get("https://jsonplaceholder.typicode.com/todos?_limit=10")
    .then(res => this.setState({todos : res.data}));
  }

//mark completed
markComplete = id => {
  this.setState({
    todos : this.state.todos.map(todo => {
    if(todo.id === id)
      {
      todo.completed = !todo.completed;
      }
    return todo;
    })
  });
};

delTodo = (id) => {
  axios.delete("https:/jsonplaceholder.typicode.com/todos/${id}").then(
    res => this.setState({
      todos: [...this.state.todos.filter(todo => todo.id !== id)]
    })
  )
  // this.setState({
  //   todos: [...this.state.todos.filter(todo => todo.id !== id)]
  // });
};

AddTodo = (title) => {
  // const newTodo = {
  //   id: uuidv4(),
  //   title,
  //   completed : false
  // };
  // this.setState({todos : [...this.state.todos, newTodo]});
  axios
  .post("https:/jsonplaceholder.typicode.com/todos",
    {
        title,
        completed: false
    })
    .then(res => this.setState({ todos : [...this.state.todos, res.data]}))
};

  render(){
    return(
       <div className="App"> 
       <Router>
         <Header />  
         <Routes>
        <Route 
          exact
          path="/ReactApp" 
          element={ 
          <React.Fragment>
            <div className="container">
             
              <Addtodo Addtodo={this.AddTodo}/>
                      <Todos todos={this.state.todos}
                      markComplete={this.markComplete}
                      delTodo={this.delTodo}
                />
              </div>
            
            </React.Fragment>
             }
        />
        <Route path="/about" element={<About />}/>
        </Routes> 
      </Router>
      </div>
    );
  }
}

export default App;
